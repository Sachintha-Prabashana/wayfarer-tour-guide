import type { PaginatedResponse } from './types';

export interface PartnerVehicleSummary {
  id: number;
  modelName: string;
  licensePlate: string;
  capacity: number;
  isActive: boolean;
  vehicleType?: {
    id: number;
    name: string;
  };
}

export interface Partner {
  id: number;
  name: string;
  phone: string;
  email?: string | null;
  companyName?: string | null;
  address?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  vehiclesCount?: number;
  vehicles?: PartnerVehicleSummary[];
}

export interface CreatePartnerInput {
  name: string;
  phone: string;
  email?: string;
  companyName?: string;
  address?: string;
  isActive?: boolean;
}

export type UpdatePartnerInput = Partial<CreatePartnerInput>;

export interface PartnerQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export type PaginatedPartners = PaginatedResponse<Partner>;
