/**
 * Guide domain models, types, and API contract interfaces
 */

export type GuideType =
  | 'NATIONAL_GUIDE'
  | 'SITE_GUIDE'
  | 'CHAUFFEUR_GUIDE'
  | 'SPECIALIST_GUIDE';

export interface Guide {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  sltdaLicenseNo: string | null;
  guideType: GuideType | string;
  languages: string[];
  experienceYears: number;
  rating: number;
  avatar: string | null;
  bio: string | null;
  specialties: string[];
  dailyRateUSD: number | null;
  isActive: boolean;
  bookingsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGuideInput {
  name: string;
  phone: string;
  email?: string;
  sltdaLicenseNo?: string;
  guideType?: string;
  languages?: string[];
  experienceYears?: number;
  rating?: number;
  avatar?: string;
  bio?: string;
  specialties?: string[];
  dailyRateUSD?: number;
}

export type UpdateGuideInput = Partial<CreateGuideInput>;

export interface GuideQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  guideType?: string;
  language?: string;
  isActive?: boolean;
}

export interface AvailableGuideQueryParams {
  startDate: string;
  endDate?: string;
  guideType?: string;
  language?: string;
}

export interface PaginatedGuidesResponse {
  data: Guide[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GuidePortalProfile extends Guide {
  userId: number;
  totalTrips: number;
  activeTrips: number;
  completedTrips: number;
}

export interface GuideAssignment {
  id: number;
  bookingReference: string;
  bookingType: string;
  status: string;
  startDate: string;
  endDate: string | null;
  adultsCount: number;
  childrenCount: number;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  destinations: string[];
  specialNotes: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  tour?: {
    id: number;
    title: string;
    slug: string;
    durationDays: number;
    durationNights: number;
    imageUrl?: string | null;
    itinerary?: Array<{
      day: number;
      title: string;
      description: string;
      activities?: string[];
      accommodation?: string;
    }>;
  } | null;
  vehicleType?: {
    id: number;
    name: string;
    capacity: number;
  } | null;
  assignedVehicle?: {
    id: number;
    modelName: string;
    licensePlate: string;
    capacity: number;
  } | null;
  assignedDriver?: {
    id: number;
    name: string;
    phone: string;
    licenseNumber: string;
  } | null;
  createdAt: string;
}

export interface PublicGuide {
  id: number;
  name: string;
  avatar: string | null;
  bio: string | null;
  sltdaLicenseNo: string | null;
  guideType: string;
  languages: string[];
  experienceYears: number;
  rating: number;
  specialties: string[];
  dailyRateUSD: number | null;
  completedTours: number;
}

export interface PublicGuidesResponse {
  data: PublicGuide[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

