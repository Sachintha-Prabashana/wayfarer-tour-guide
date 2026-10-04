export class PartnerVehicleSummaryDto {
  id: number;
  modelName: string;
  licensePlate: string;
  capacity: number;
  isActive: boolean;
}

export class PartnerResponseDto {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  companyName: string | null;
  address: string | null;
  isActive: boolean;
  vehiclesCount: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<PartnerResponseDto>) {
    Object.assign(this, partial);
  }
}
