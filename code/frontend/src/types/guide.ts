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
