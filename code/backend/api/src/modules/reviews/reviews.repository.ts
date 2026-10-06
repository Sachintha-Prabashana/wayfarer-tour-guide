import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { Prisma } from '../../core/database/prisma/generated/client';

@Injectable()
export class ReviewsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    tourId?: number;
    bookingId?: number;
    bookingRef?: string;
    authorName: string;
    authorEmail?: string;
    authorCountry?: string;
    rating: number;
    title?: string;
    comment: string;
    images?: string[];
    subRatings?: any;
    status?: string;
    isVerified?: boolean;
  }) {
    return this.prisma.review.create({
      data: {
        tourId: data.tourId,
        bookingId: data.bookingId,
        bookingRef: data.bookingRef,
        reviewerName: data.authorName,
        authorEmail: data.authorEmail,
        authorCountry: data.authorCountry,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
        images: data.images || [],
        subRatings: data.subRatings || {},
        status: data.status || 'PENDING',
        isVerified: data.isVerified || false,
      },
      include: {
        tour: {
          select: { id: true, title: true, slug: true },
        },
      },
    });
  }

  async findByTourIdPublic(tourId: number, rating?: number, page = 1, limit = 10) {
    const where: Prisma.ReviewWhereInput = {
      tourId,
      status: 'APPROVED',
      ...(rating && { rating }),
    };

    const [items, total] = await Promise.all([
      this.prisma.review.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.review.count({ where }),
    ]);

    return { items, total };
  }

  async getTourReviewStats(tourId: number) {
    const approvedReviews = await this.prisma.review.findMany({
      where: { tourId, status: 'APPROVED' },
      select: { rating: true, subRatings: true },
    });

    const totalReviews = approvedReviews.length;
    if (totalReviews === 0) {
      return {
        averageRating: 5.0,
        totalReviews: 0,
        recommendationPercentage: 100,
        distribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
        subRatings: { guideService: 5, vehicleComfort: 5, itineraryPacing: 5, valueForMoney: 5 },
      };
    }

    const distribution: Record<string, number> = { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 };
    let ratingSum = 0;
    let recommendCount = 0;

    for (const rev of approvedReviews) {
      ratingSum += rev.rating;
      if (rev.rating >= 4) recommendCount++;
      const key = String(Math.min(5, Math.max(1, rev.rating)));
      distribution[key] = (distribution[key] || 0) + 1;
    }

    const averageRating = Number((ratingSum / totalReviews).toFixed(2));
    const recommendationPercentage = Math.round((recommendCount / totalReviews) * 100);

    return {
      averageRating,
      totalReviews,
      recommendationPercentage,
      distribution,
      subRatings: { guideService: 4.9, vehicleComfort: 4.8, itineraryPacing: 4.8, valueForMoney: 4.9 },
    };
  }

  async findFeaturedPublic(limit = 6) {
    return this.prisma.review.findMany({
      where: { status: 'APPROVED', isFeatured: true },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        tour: { select: { id: true, title: true, slug: true } },
      },
    });
  }

  async findAdminReviews(filters: {
    status?: string;
    tourId?: number;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const page = filters.page || 1;
    const limit = filters.limit || 15;

    const where: Prisma.ReviewWhereInput = {
      ...(filters.status && { status: filters.status }),
      ...(filters.tourId && { tourId: filters.tourId }),
      ...(filters.search && {
        OR: [
          { reviewerName: { contains: filters.search, mode: 'insensitive' } },
          { title: { contains: filters.search, mode: 'insensitive' } },
          { bookingRef: { contains: filters.search, mode: 'insensitive' } },
        ],
      }),
    };

    const [items, total] = await Promise.all([
      this.prisma.review.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          tour: { select: { id: true, title: true, slug: true } },
        },
      }),
      this.prisma.review.count({ where }),
    ]);

    return { items, total };
  }

  async getAdminCounters() {
    const [pendingCount, approvedCount, rejectedCount, featuredCount, totalCount] =
      await Promise.all([
        this.prisma.review.count({ where: { status: 'PENDING' } }),
        this.prisma.review.count({ where: { status: 'APPROVED' } }),
        this.prisma.review.count({ where: { status: 'REJECTED' } }),
        this.prisma.review.count({ where: { isFeatured: true } }),
        this.prisma.review.count(),
      ]);

    return {
      pendingCount,
      approvedCount,
      rejectedCount,
      featuredCount,
      totalCount,
    };
  }

  async findBookingByReference(reference: string) {
    return this.prisma.booking.findUnique({
      where: { bookingReference: reference },
      select: { id: true, bookingReference: true, tourId: true, customerName: true },
    });
  }

  async findById(id: number) {
    return this.prisma.review.findUnique({
      where: { id },
      include: {
        tour: { select: { id: true, title: true, slug: true } },
      },
    });
  }

  async update(id: number, data: Prisma.ReviewUpdateInput) {
    return this.prisma.review.update({
      where: { id },
      data,
      include: {
        tour: { select: { id: true, title: true, slug: true } },
      },
    });
  }

  async delete(id: number) {
    return this.prisma.review.delete({
      where: { id },
    });
  }
}
