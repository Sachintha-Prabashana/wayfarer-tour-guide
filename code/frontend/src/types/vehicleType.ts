export interface VehicleType {
  id: number;
  name: string;
  capacity: number;
  luggageCap: number;
  imageUrl?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  vehiclesCount?: number;
}

export interface CreateVehicleTypeInput {
  name: string;
  capacity: number;
  luggageCap: number;
  isActive?: boolean;
  image?: File;
}

export type UpdateVehicleTypeInput = Partial<CreateVehicleTypeInput>;

export interface VehicleTypeQueryParams {
  search?: string;
  isActive?: boolean;
}
