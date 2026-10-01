export type TourCategory =
  'cultural' | 'adventure' | 'beach' | 'wildlife' | 'luxury' | 'honeymoon' | 'family';

export type VehicleCompatibilityType = 'Sedan' | 'SUV' | 'Van' | 'Mini-coach';

export interface ItineraryDay {
  day: number;
  title: string;
  subtitle?: string;
  description: string;
  driveInfo?: string;
  meals?: string[];
  accommodation?: string;
  activities?: string[];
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

export interface TourPackage {
  id: string;
  aliasIds?: string[];
  title: string;
  subtitle: string;
  category: TourCategory;
  categoryLabel?: string;
  badge?: string;
  destinations: string[];
  supportedVehicles: VehicleCompatibilityType[];
  durationDays: number;
  durationNights?: number;
  priceUSD: number;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  isPublished?: boolean;
  image: string;
  galleryImages: string[];
  overview: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  routeWaypoints?: string[];
  quickMetrics?: TourQuickMetrics;
  itinerary: ItineraryDay[];
  hotels?: TourHotel[];
  faqs?: TourFAQ[];
  reviews?: TourReview[];
  createdAt?: string;
  updatedAt?: string;
}
