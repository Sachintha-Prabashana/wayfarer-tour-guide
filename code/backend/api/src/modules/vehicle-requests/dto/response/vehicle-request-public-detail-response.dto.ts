import { VehicleRequestStatus } from '../../../../common/enums/index.js';

export class PublicVehicleSummaryDto {
  id!: number;
  modelName!: string;
  licensePlate!: string;
  capacity!: number;
  imageUrl?: string | null;
  typeName?: string | null;
}

export class PublicTripDetailDto {
  customerName!: string;
  startDate!: Date;
  endDate!: Date | null;
  formattedDateRange!: string;
  durationDays!: number;
  adultsCount!: number;
  childrenCount!: number;
  totalGuests!: number;
  pickupLocation!: string | null;
  dropoffLocation!: string | null;
  destinations!: string[];
  routeSummary!: string;
  specialNotes!: string | null;
}

export class VehicleRequestPublicDetailResponseDto {
  token!: string;
  status!: VehicleRequestStatus;
  respondedAt!: Date | null;
  createdAt!: Date;
  vehicle!: PublicVehicleSummaryDto;
  trip!: PublicTripDetailDto;

  constructor(partial: Partial<VehicleRequestPublicDetailResponseDto>) {
    Object.assign(this, partial);
  }
}
