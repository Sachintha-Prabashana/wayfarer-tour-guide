export class DriverBookingSummaryDto {
  id: number;
  bookingReference: string;
  startDate: Date;
  endDate: Date | null;
  status: string;
}

export class DriverResponseDto {
  id: number;
  name: string;
  phone: string;
  licenseNumber: string | null;
  isActive: boolean;
  bookingsCount: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<DriverResponseDto>) {
    Object.assign(this, partial);
  }
}
