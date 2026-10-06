import { Injectable } from '@nestjs/common';
import { AnalyticsRepository } from './analytics.repository.js';
import {
  CurrentMonthDashboardResponseDto,
  DailyRevenuePoint,
} from './dto/dashboard-overview-response.dto.js';

@Injectable()
export class AnalyticsService {
  constructor(private readonly repository: AnalyticsRepository) {}

  async getCurrentMonthDashboard(): Promise<CurrentMonthDashboardResponseDto> {
    const now = new Date();

    // 1. Current Month Boundaries (1st of month 00:00:00 to End of month 23:59:59)
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // 2. Previous Month Boundaries (1st of last month 00:00:00 to End of last month 23:59:59)
    const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0, 0);
    const previousMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

    const monthName = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    // 3. Parallel Database Aggregations
    const [rawKpis, dailyBookings, statusBreakdown, topTours, recentActivity] =
      await Promise.all([
        this.repository.getCurrentMonthKpiData(
          currentMonthStart,
          currentMonthEnd,
          previousMonthStart,
          previousMonthEnd,
        ),
        this.repository.getCurrentMonthDailyBookings(currentMonthStart, currentMonthEnd),
        this.repository.getCurrentMonthStatusBreakdown(currentMonthStart, currentMonthEnd),
        this.repository.getCurrentMonthTopTours(currentMonthStart, currentMonthEnd, 5),
        this.repository.getCurrentMonthActivityStream(currentMonthStart, 8),
      ]);

    // 4. Growth Calculations vs Previous Month
    const revenueGrowth = this.calculateGrowth(
      rawKpis.currentMonthRevenue,
      rawKpis.previousMonthRevenue,
    );
    const bookingsGrowth = this.calculateGrowth(
      rawKpis.currentMonthBookingsCount,
      rawKpis.previousMonthBookingsCount,
    );

    const utilizationRate =
      rawKpis.totalVehicles > 0
        ? Number(((rawKpis.assignedVehicles / rawKpis.totalVehicles) * 100).toFixed(1))
        : 0;

    // 5. Day-by-Day Current Month Revenue Chart (Days 1 to End of Month)
    const dailyRevenueChart = this.buildDailyChart(
      dailyBookings,
      now.getFullYear(),
      now.getMonth(),
    );

    return {
      month: monthName,
      kpis: {
        monthName,
        totalRevenue: {
          value: rawKpis.currentMonthRevenue,
          growthPercent: revenueGrowth,
          subLabel: `vs last month ($${rawKpis.previousMonthRevenue.toLocaleString()})`,
        },
        confirmedBookings: {
          value: rawKpis.currentMonthBookingsCount,
          growthPercent: bookingsGrowth,
          subLabel: `vs last month (${rawKpis.previousMonthBookingsCount} bookings)`,
        },
        fleetUtilizationRate: {
          value: utilizationRate,
          growthPercent: 0,
          subLabel: `${rawKpis.assignedVehicles} of ${rawKpis.totalVehicles} active vehicles in tour`,
        },
        averageReviewScore: {
          value: rawKpis.averageRating,
          growthPercent: 0,
          subLabel: `${rawKpis.totalReviewsThisMonth} reviews submitted this month`,
        },
        pendingQuotesCount: rawKpis.pendingQuotesCount,
        pendingReviewsCount: rawKpis.pendingReviewsCount,
      },
      dailyRevenueChart,
      bookingStatusDistribution: statusBreakdown as any,
      topTours,
      recentActivity,
    };
  }

  private calculateGrowth(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Number((((current - previous) / previous) * 100).toFixed(1));
  }

  private buildDailyChart(
    bookings: { createdAt: Date; quotedAmount: any }[],
    year: number,
    month: number,
  ): DailyRevenuePoint[] {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dayMap = new Map<number, { revenue: number; bookings: number; dateStr: string }>();

    // Prepopulate all days of current month (1 to 28/30/31)
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      dayMap.set(day, {
        revenue: 0,
        bookings: 0,
        dateStr: d.toISOString().split('T')[0],
      });
    }

    // Populate actual booking transactions
    for (const b of bookings) {
      const bDate = new Date(b.createdAt);
      const day = bDate.getDate();
      const entry = dayMap.get(day);
      if (entry) {
        entry.revenue += Number(b.quotedAmount || 0);
        entry.bookings += 1;
      }
    }

    return Array.from(dayMap.entries()).map(([day, val]) => ({
      day,
      date: val.dateStr,
      label: `Day ${day}`,
      revenue: val.revenue,
      bookings: val.bookings,
    }));
  }
}
