export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'ARCHIVED';

export interface ReviewSubRatings {
  guideService?: number;
  vehicleComfort?: number;
  itineraryPacing?: number;
  valueForMoney?: number;
}

export interface ReviewDistribution {
  '5': number;
  '4': number;
  '3': number;
  '2': number;
  '1': number;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  recommendationPercentage: number;
  distribution: ReviewDistribution;
  subRatings?: ReviewSubRatings;
}

export interface TourReviewItem {
  id: number;
  tourId?: number | null;
  tourTitle?: string;
  tourSlug?: string;
  bookingId?: number | null;
  bookingRef?: string | null;
  authorName: string;
  authorEmail?: string | null;
  authorCountry?: string | null;
  authorAvatar?: string | null;
  rating: number;
  subRatings?: ReviewSubRatings;
  title?: string | null;
  comment: string;
  images: string[];
  status: ReviewStatus;
  isFeatured: boolean;
  isVerified: boolean;
  adminReply?: string | null;
  adminRepliedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TourReviewsPublicResponse {
  stats: ReviewStats;
  items: TourReviewItem[];
  meta: {
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
}

export interface CreateReviewInput {
  tourId: number | string;
  bookingRef?: string;
  authorName: string;
  authorEmail?: string;
  authorCountry?: string;
  rating: number;
  title: string;
  comment: string;
  images?: File[];
  subRatings?: ReviewSubRatings;
}

export interface AdminReviewQueryParams {
  page?: number;
  limit?: number;
  status?: ReviewStatus;
  tourId?: number;
  search?: string;
  isVerified?: boolean;
  isFeatured?: boolean;
}

export interface AdminReviewCounters {
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  featuredCount: number;
  totalCount: number;
}
