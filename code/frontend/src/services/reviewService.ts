import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  TourReviewsPublicResponse,
  TourReviewItem,
  CreateReviewInput,
  AdminReviewQueryParams,
  AdminReviewCounters,
  ReviewStatus,
} from '@/types/review';

export const reviewService = {
  // Public Client Endpoints
  async getPublicTourReviews(
    tourId: number | string,
    params?: { page?: number; limit?: number; rating?: number },
  ): Promise<TourReviewsPublicResponse> {
    const response = await api.get<ApiResponse<TourReviewsPublicResponse>>(
      `/tours/${tourId}/reviews`,
      { params },
    );
    return response.data.data;
  },

  async getFeaturedReviews(limit = 6): Promise<TourReviewItem[]> {
    const response = await api.get<ApiResponse<TourReviewItem[]>>('/reviews/featured', {
      params: { limit },
    });
    return response.data.data;
  },

  async submitReview(data: CreateReviewInput): Promise<TourReviewItem> {
    const formData = new FormData();
    formData.append('tourId', String(data.tourId));
    if (data.bookingRef) formData.append('bookingRef', data.bookingRef.trim());
    formData.append('authorName', data.authorName);
    if (data.authorEmail) formData.append('authorEmail', data.authorEmail);
    if (data.authorCountry) formData.append('authorCountry', data.authorCountry);
    formData.append('rating', String(data.rating));
    formData.append('title', data.title);
    formData.append('comment', data.comment);

    if (data.subRatings) {
      formData.append('subRatings', JSON.stringify(data.subRatings));
    }

    if (data.images && data.images.length > 0) {
      data.images.slice(0, 5).forEach((file) => {
        formData.append('images', file);
      });
    }

    const response = await api.post<ApiResponse<TourReviewItem>>(
      `/tours/${data.tourId}/reviews`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    );
    return response.data.data;
  },

  // Admin Moderation Endpoints
  async getAdminReviews(params?: AdminReviewQueryParams): Promise<{
    items: TourReviewItem[];
    meta: { page: number; limit: number; totalPages: number; totalItems: number };
  }> {
    const response = await api.get<
      ApiResponse<{
        items: TourReviewItem[];
        meta: { page: number; limit: number; totalPages: number; totalItems: number };
      }>
    >('/admin/reviews', { params });
    return response.data.data;
  },

  async getAdminCounters(): Promise<AdminReviewCounters> {
    const response = await api.get<ApiResponse<AdminReviewCounters>>('/admin/reviews/stats');
    return response.data.data;
  },

  async updateStatus(id: number, status: ReviewStatus): Promise<TourReviewItem> {
    const response = await api.patch<ApiResponse<TourReviewItem>>(
      `/admin/reviews/${id}/status`,
      { status },
    );
    return response.data.data;
  },

  async toggleFeatured(id: number, isFeatured: boolean): Promise<TourReviewItem> {
    const response = await api.patch<ApiResponse<TourReviewItem>>(
      `/admin/reviews/${id}/feature`,
      { isFeatured },
    );
    return response.data.data;
  },

  async submitAdminReply(id: number, reply: string): Promise<TourReviewItem> {
    const response = await api.post<ApiResponse<TourReviewItem>>(
      `/admin/reviews/${id}/reply`,
      { reply },
    );
    return response.data.data;
  },

  async deleteReview(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(
      `/admin/reviews/${id}`,
    );
    return response.data.data;
  },
};
