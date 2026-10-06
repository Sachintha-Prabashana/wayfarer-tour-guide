import { Injectable, NotFoundException } from '@nestjs/common';
import { ReviewsRepository } from './reviews.repository.js';
import { CloudinaryService } from '../../core/cloudinary/cloudinary.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewQueryDto } from './dto/review-query.dto.js';

@Injectable()
export class ReviewsService {
  constructor(
    private readonly repository: ReviewsRepository,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async submitReview(data: CreateReviewDto, files?: Express.Multer.File[]) {
    // 1. Upload photos if provided
    const imageUrls: string[] = [];
    if (files && files.length > 0) {
      for (const file of files) {
        try {
          const res = await this.cloudinary.uploadImage(file, 'wayfarer/reviews');
          if (res?.url) {
            imageUrls.push(res.url);
          }
        } catch (e) {
          // Log and continue gracefully
        }
      }
    }

    // 2. Booking Reference verification
    let isVerified = false;
    let bookingId: number | undefined = undefined;

    if (data.bookingRef && data.bookingRef.trim().length > 0) {
      const booking = await this.repository.findBookingByReference(data.bookingRef.trim());
      if (booking) {
        isVerified = true;
        bookingId = booking.id;
      }
    }

    let parsedSubRatings = undefined;
    if (data.subRatings) {
      try {
        parsedSubRatings = JSON.parse(data.subRatings);
      } catch {
        parsedSubRatings = undefined;
      }
    }

    const review = await this.repository.create({
      tourId: data.tourId,
      bookingId,
      bookingRef: data.bookingRef?.trim(),
      authorName: data.authorName,
      authorEmail: data.authorEmail,
      authorCountry: data.authorCountry,
      rating: data.rating,
      title: data.title,
      comment: data.comment,
      images: imageUrls,
      subRatings: parsedSubRatings,
      status: 'PENDING',
      isVerified,
    });

    return this.mapReviewItem(review);
  }

  async getTourReviewsPublic(tourId: number, query: ReviewQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const [{ items, total }, stats] = await Promise.all([
      this.repository.findByTourIdPublic(tourId, query.rating, page, limit),
      this.repository.getTourReviewStats(tourId),
    ]);

    return {
      stats,
      items: items.map(this.mapReviewItem),
      meta: {
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        totalItems: total,
      },
    };
  }

  async getFeaturedPublic(limit = 6) {
    const items = await this.repository.findFeaturedPublic(limit);
    return items.map(this.mapReviewItem);
  }

  async getAdminReviews(query: ReviewQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 15;

    const { items, total } = await this.repository.findAdminReviews({
      status: query.status,
      tourId: query.tourId,
      search: query.search,
      page,
      limit,
    });

    return {
      items: items.map(this.mapReviewItem),
      meta: {
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        totalItems: total,
      },
    };
  }

  async getAdminCounters() {
    return this.repository.getAdminCounters();
  }

  async updateStatus(id: number, status: string) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`Review #${id} not found.`);

    const updated = await this.repository.update(id, {
      status,
      approvedAt: status === 'APPROVED' ? new Date() : existing.approvedAt,
    });
    return this.mapReviewItem(updated);
  }

  async toggleFeatured(id: number, isFeatured: boolean) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`Review #${id} not found.`);

    const updated = await this.repository.update(id, {
      isFeatured,
    });
    return this.mapReviewItem(updated);
  }

  async submitAdminReply(id: number, reply: string) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`Review #${id} not found.`);

    const updated = await this.repository.update(id, {
      adminReply: reply,
      adminRepliedAt: new Date(),
    });
    return this.mapReviewItem(updated);
  }

  async deleteReview(id: number) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`Review #${id} not found.`);

    await this.repository.delete(id);
    return { message: `Review #${id} permanently deleted.` };
  }

  private mapReviewItem = (item: any) => {
    return {
      id: item.id,
      tourId: item.tourId,
      tourTitle: item.tour?.title,
      tourSlug: item.tour?.slug,
      bookingId: item.bookingId,
      bookingRef: item.bookingRef,
      authorName: item.reviewerName,
      authorEmail: item.authorEmail,
      authorCountry: item.authorCountry,
      authorAvatar: item.authorAvatar,
      rating: item.rating,
      subRatings: item.subRatings,
      title: item.title,
      comment: item.comment,
      images: item.images || [],
      status: item.status,
      isFeatured: item.isFeatured,
      isVerified: item.isVerified,
      adminReply: item.adminReply,
      adminRepliedAt: item.adminRepliedAt,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    };
  };
}
