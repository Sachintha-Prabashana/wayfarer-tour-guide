export class AdminVehicleTypeResponseDto {
  id: number;
  name: string;
  capacity: number;
  luggageCap: number;
  imageUrl: string | null;
  isActive: boolean;
  vehiclesCount: number;
  bookingsCount: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<AdminVehicleTypeResponseDto>) {
    Object.assign(this, partial);
  }
}
