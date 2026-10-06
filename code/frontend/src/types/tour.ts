import type { PaginatedResponse } from './types';
import type { Destination } from './destination';

export type TourType = 'STANDARD' | 'PACKAGE';
export type TourStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type TourCategory =
  | 'cultural'
  | 'adventure'
  | 'beach'
  | 'wildlife'
  | 'luxury'
  | 'honeymoon'
  | 'family';

export type VehicleCompatibilityType = 'Sedan' | 'SUV' | 'Van' | 'Mini-coach';

export interface ItineraryDay {
  day: number;
  title: string;
  subtitle?: string;
  description: string;
  activities?: string[];
  meals?: string[];
  accommodation?: string;
  driveInfo?: string;
  image?: string;
}

export interface TourHotel {
  name: string;
  location: string;
  stars: number;
  category: string;
  image?: string;
}

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface TourReview {
  id: string;
  author: string;
  country: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  avatar?: string;
}

export interface TourQuickMetrics {
  pace: string;
  groupType: string;
  accommodations: string;
  bestSeason: string;
  totalDistance: string;
  language: string;
}

export interface TourSummary {
  id: number;
  title: string;
  slug: string;
  tourType: TourType;
  description?: string | null;
  durationDays: number;
  durationNights: number;
  basePrice?: number | null;
  status: TourStatus;
  isFeatured: boolean;
  imageUrl?: string | null;
  destination?: Destination | null;
  destinations?: Destination[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminTourDetail extends TourSummary {
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  images: string[];
  destinationId?: number | null;
  bookingsCount: number;
}

export interface CreateTourInput {
  title: string;
  slug?: string;
  tourType?: TourType;
  description?: string;
  durationDays: number;
  durationNights?: number;
  basePrice?: number;
  status?: TourStatus;
  isFeatured?: boolean;
  itinerary?: ItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  imageUrl?: string;
  images?: string[];
  destinationId?: number | null;
  destinationIds?: number[];
  coverImage?: File;
  galleryImages?: File[];
}

export type UpdateTourInput = Partial<CreateTourInput>;

export interface TourQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  tourType?: TourType;
  status?: TourStatus;
  durationDays?: number;
  destinationId?: number;
  isFeatured?: boolean;
}

export type PaginatedTours = PaginatedResponse<TourSummary>;

// Form state interface used across all editor subcomponents and public pages
export interface TourPackageFormData {
  id?: string | number;
  aliasIds?: string[];
  title: string;
  slug?: string;
  subtitle?: string;
  tourType?: TourType;
  category?: TourCategory;
  categoryLabel?: string;
  badge?: string;
  destinations?: string[];
  destinationId?: number | null;
  destinationIds?: number[];
  supportedVehicles?: VehicleCompatibilityType[];
  durationDays?: number;
  durationNights?: number;
  priceUSD?: number;
  basePrice?: number;
  rating?: number;
  reviewsCount?: number;
  featured?: boolean;
  isFeatured?: boolean;
  isPublished?: boolean;
  status?: TourStatus;
  image: string;
  imageUrl?: string;
  coverImageFile?: File | null;
  galleryImages: string[];
  galleryImageFiles?: File[];
  images?: string[];
  overview: string;
  description?: string;
  highlights: string[];
  included: string[];
  inclusions?: string[];
  excluded: string[];
  exclusions?: string[];
  routeWaypoints?: string[];
  quickMetrics?: TourQuickMetrics | Record<string, string>;
  itinerary: ItineraryDay[];
  hotels?: TourHotel[];
  faqs?: TourFAQ[];
  reviews?: TourReview[];
  createdAt?: string;
  updatedAt?: string;
}

// Backwards compatibility alias for components typing
export type TourPackage = TourPackageFormData;
