import { VehicleRequestStatus } from '../../../../common/enums/index.js';

export class VehicleRequestAdminResponseDto {
  id!: number;
  bookingId!: number;
  vehicleId!: number;
  token!: string;
  status!: VehicleRequestStatus;
  respondedAt!: Date | null;
  createdAt!: Date;
  updatedAt!: Date;
  whatsAppUrl?: string;

  partner?: {
    id: number;
    name: string;
    phone: string;
    companyName: string | null;
  } | null;

  vehicle?: {
    id: number;
    modelName: string;
    licensePlate: string;
    capacity: number;
    source: string;
    vehicleTypeId: number;
    typeName?: string;
  };

  booking?: {
    id: number;
    bookingReference: string;
    customerName: string;
    startDate: Date;
    endDate: Date | null;
    status: string;
    totalGuests: number;
  };

  constructor(partial: Partial<VehicleRequestAdminResponseDto>) {
    Object.assign(this, partial);
  }
}
