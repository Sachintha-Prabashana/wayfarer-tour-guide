import { VehicleSource } from '../../../../common/enums/index.js';

export class VehicleTypeSummaryDto {
  id: number;
  name: string;
  capacity: number;
}

export class PartnerBriefDto {
  id: number;
  name: string;
  phone: string;
}

export class VehicleResponseDto {
  id: number;
  modelName: string;
  licensePlate: string;
  source: VehicleSource;
  capacity: number;
  images: string[];
  isActive: boolean;
  vehicleTypeId: number;
  vehicleType?: VehicleTypeSummaryDto;
  partnerId: number | null;
  partner?: PartnerBriefDto | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<VehicleResponseDto>) {
    Object.assign(this, partial);
  }
}
