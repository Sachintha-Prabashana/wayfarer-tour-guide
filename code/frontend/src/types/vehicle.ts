import type { PaginatedResponse } from './types';
import type { Partner } from './partner';
import type { VehicleType } from './vehicleType';

export type VehicleSource = 'OWN' | 'PARTNER';

export interface Vehicle {
  id: number;
  vehicleTypeId: number;
  partnerId?: number | null;
  source: VehicleSource;
  modelName: string;
  licensePlate: string;
  capacity: number;
  images: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  vehicleType?: VehicleType;
  partner?: Partner | null;
}

export interface CreateVehicleInput {
  vehicleTypeId: number;
  partnerId?: number | null;
  source: VehicleSource;
  modelName: string;
  licensePlate: string;
  capacity: number;
  isActive?: boolean;
  images?: File[];
}

export interface UpdateVehicleInput extends Partial<Omit<CreateVehicleInput, 'images'>> {
  images?: File[];
}

export interface VehicleQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  vehicleTypeId?: number;
  partnerId?: number;
  source?: VehicleSource;
  isActive?: boolean;
}

export interface AvailableVehicleQueryParams {
  startDate: string;
  endDate?: string;
  vehicleTypeId?: number;
  minCapacity?: number;
}

export type PaginatedVehicles = PaginatedResponse<Vehicle>;
