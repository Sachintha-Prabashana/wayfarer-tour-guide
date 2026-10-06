/**
 * Sri Lanka Geographical Regions for Wayfarer Destination Catalog
 */
export const SRI_LANKA_REGIONS = [
  'Central Hill Country',
  'Cultural Triangle',
  'Southern Coast',
  'Western Coast',
  'Eastern Coast',
  'Northern Province',
  'North Central Province',
  'Uva Province',
  'Sabaragamuwa',
  'North Western Province',
] as const;

export type SriLankaRegion = (typeof SRI_LANKA_REGIONS)[number] | string;

export interface Destination {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  region: string | null;
  isFeatured: boolean;
  toursCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface LinkedTourSummary {
  id: number;
  title: string;
  slug: string;
  durationDays: number;
  durationNights: number;
  basePrice: number | null;
  status: string;
  imageUrl: string | null;
}

export interface DestinationDetail extends Destination {
  tours: LinkedTourSummary[];
}

export interface DestinationQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  region?: string;
  isFeatured?: boolean;
}

export interface PaginatedDestinationsResponse {
  data: Destination[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateDestinationInput {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  region?: string;
  isFeatured?: boolean;
}

export interface UpdateDestinationInput {
  name?: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  region?: string;
  isFeatured?: boolean;
}

export interface UploadImageResponse {
  url: string;
  imageUrl?: string;
  publicId?: string;
}
