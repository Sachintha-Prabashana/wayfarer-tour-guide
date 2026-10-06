import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';

@Injectable()
export class AnalyticsRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fetch Current Month & Previous Month Raw Aggregates in Parallel
   */
  async getCurrentMonthKpiData(
    currentMonthStart: Date,
    currentMonthEnd: Date,
    previousMonthStart: Date,
    previousMonthEnd: Date,
  ) {
    const [
      currentRevenueData,
      previousRevenueData,
      currentMonthBookingsCount,
      previousMonthBookingsCount,
      pendingQuotesCount,
      pendingReviewsCount,
      totalVehicles,
      assignedVehicles,
      thisMonthReviewStats,
    ] = await Promise.all([
      // 1. Current Month Revenue (CONFIRMED, IN_PROGRESS, COMPLETED)
      this.prisma.booking.aggregate({
        _sum: { quotedAmount: true },
        where: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
          createdAt: { gte: currentMonthStart, lte: currentMonthEnd },
        },
      }),
      // 2. Previous Month Revenue (for MTD comparative baseline)
      this.prisma.booking.aggregate({
        _sum: { quotedAmount: true },
        where: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
          createdAt: { gte: previousMonthStart, lte: previousMonthEnd },
        },
      }),
      // 3. Current Month Confirmed Bookings Count
      this.prisma.booking.count({
        where: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
          createdAt: { gte: currentMonthStart, lte: currentMonthEnd },
        },
      }),
      // 4. Previous Month Confirmed Bookings Count
      this.prisma.booking.count({
        where: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
          createdAt: { gte: previousMonthStart, lte: previousMonthEnd },
        },
      }),
      // 5. Total Pending Quote Requests
      this.prisma.booking.count({
        where: { status: { in: ['NEW', 'QUOTED'] } },
      }),
      // 6. Total Pending Moderation Reviews
      this.prisma.review.count({
        where: { status: 'PENDING' },
      }),
      // 7. Active Vehicles Count
      this.prisma.vehicle.count({
        where: { isActive: true },
      }),
      // 8. Currently Assigned / In-Tour Vehicles
      this.prisma.booking.count({
        where: {
          status: { in: ['CONFIRMED', 'IN_PROGRESS'] },
          assignedVehicleId: { not: null },
        },
      }),
      // 9. This Month's Approved Review Average
      this.prisma.review.aggregate({
        _avg: { rating: true },
        _count: { id: true },
        where: {
          status: 'APPROVED',
          createdAt: { gte: currentMonthStart, lte: currentMonthEnd },
        },
      }),
    ]);

    return {
      currentMonthRevenue: Number(currentRevenueData._sum.quotedAmount || 0),
      previousMonthRevenue: Number(previousRevenueData._sum.quotedAmount || 0),
      currentMonthBookingsCount,
      previousMonthBookingsCount,
      pendingQuotesCount,
      pendingReviewsCount,
      totalVehicles,
      assignedVehicles,
      averageRating: Number((thisMonthReviewStats._avg.rating || 5.0).toFixed(2)),
      totalReviewsThisMonth: thisMonthReviewStats._count.id,
    };
  }

  /**
   * Fetch day-by-day bookings for the current month
   */
  async getCurrentMonthDailyBookings(currentMonthStart: Date, currentMonthEnd: Date) {
    return this.prisma.booking.findMany({
      where: {
        status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
        createdAt: { gte: currentMonthStart, lte: currentMonthEnd },
      },
      select: {
        createdAt: true,
        quotedAmount: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  /**
   * Booking status breakdown for trips created in current month
   */
  async getCurrentMonthStatusBreakdown(currentMonthStart: Date, currentMonthEnd: Date) {
    const statusGroups = await this.prisma.booking.groupBy({
      by: ['status'],
      where: { createdAt: { gte: currentMonthStart, lte: currentMonthEnd } },
      _count: { id: true },
    });

    const breakdown: Record<string, number> = {
      NEW: 0,
      QUOTED: 0,
      CONFIRMED: 0,
      IN_PROGRESS: 0,
      COMPLETED: 0,
      CANCELLED: 0,
    };

    for (const group of statusGroups) {
      breakdown[group.status] = group._count.id;
    }

    return breakdown;
  }

  /**
   * Top selling tours for the current month
   */
  async getCurrentMonthTopTours(currentMonthStart: Date, currentMonthEnd: Date, limit = 5) {
    const topTours = await this.prisma.tour.findMany({
      take: limit,
      where: { status: 'PUBLISHED' },
      select: {
        id: true,
        title: true,
        slug: true,
        tourType: true,
        bookings: {
          where: {
            status: { in: ['CONFIRMED', 'IN_PROGRESS', 'COMPLETED'] },
            createdAt: { gte: currentMonthStart, lte: currentMonthEnd },
          },
          select: { quotedAmount: true },
        },
        reviews: {
          where: { status: 'APPROVED' },
          select: { rating: true },
        },
      },
    });

    return topTours
      .map((t) => {
        const bookingsCount = t.bookings.length;
        const totalRevenue = t.bookings.reduce(
          (sum, b) => sum + Number(b.quotedAmount || 0),
          0,
        );
        const avgRating =
          t.reviews.length > 0
            ? Number(
                (
                  t.reviews.reduce((sum, r) => sum + r.rating, 0) / t.reviews.length
                ).toFixed(2),
              )
            : 5.0;

        return {
          id: t.id,
          title: t.title,
          slug: t.slug,
          category: t.tourType,
          bookingsCount,
          totalRevenue,
          averageRating: avgRating,
        };
      })
      .sort((a, b) => b.totalRevenue - a.totalRevenue);
  }

  /**
   * Recent activity stream for the current month
   */
  async getCurrentMonthActivityStream(currentMonthStart: Date, limit = 8) {
    const [recentBookings, recentReviews] = await Promise.all([
      this.prisma.booking.findMany({
        take: limit,
        where: { createdAt: { gte: currentMonthStart } },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          bookingReference: true,
          customerName: true,
          status: true,
          quotedAmount: true,
          createdAt: true,
        },
      }),
      this.prisma.review.findMany({
        take: limit,
        where: { createdAt: { gte: currentMonthStart } },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          reviewerName: true,
          rating: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    const activity: any[] = [];

    recentBookings.forEach((b) => {
      activity.push({
        id: `booking-${b.id}`,
        type: b.status === 'NEW' ? 'QUOTE_REQUEST' : 'BOOKING_CREATED',
        title:
          b.status === 'NEW'
            ? `New Quote Request (${b.bookingReference})`
            : `Booking Confirmed: ${b.bookingReference}`,
        description: `Customer ${b.customerName} · Amount: $${Number(b.quotedAmount || 0).toLocaleString()}`,
        timestamp: b.createdAt.toISOString(),
        referenceId: b.id,
      });
    });

    recentReviews.forEach((r) => {
      activity.push({
        id: `review-${r.id}`,
        type: 'REVIEW_SUBMITTED',
        title: `Guest Review Submitted (${r.rating}★)`,
        description: `By ${r.reviewerName} · Status: ${r.status}`,
        timestamp: r.createdAt.toISOString(),
        referenceId: r.id,
      });
    });

    return activity
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .slice(0, limit);
  }
}
