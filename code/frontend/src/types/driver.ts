import type { PaginatedResponse } from './types';

export interface Driver {
  id: number;
  name: string;
  phone: string;
  licenseNumber?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDriverInput {
  name: string;
  phone: string;
  licenseNumber?: string;
  isActive?: boolean;
}

export type UpdateDriverInput = Partial<CreateDriverInput>;

export interface DriverQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface AvailableDriverQueryParams {
  startDate: string;
  endDate?: string;
}

export type PaginatedDrivers = PaginatedResponse<Driver>;
