import { BookingStatus, BookingType } from '../../../../common/enums/index.js';

export class BookingTourSummaryDto {
  id: number;
  title: string;
  slug: string;
  durationDays: number;
  imageUrl: string | null;
}

export class BookingVehicleTypeSummaryDto {
  id: number;
  name: string;
  capacity: number;
}

export class BookingAssignedVehicleSummaryDto {
  id: number;
  modelName: string;
  licensePlate: string;
  source: string;
}

export class BookingAssignedDriverSummaryDto {
  id: number;
  name: string;
  phone: string;
}

export class BookingResponseDto {
  id: number;
  bookingReference: string;
  bookingType: BookingType;
  tourId: number | null;
  tour?: BookingTourSummaryDto | null;
  vehicleTypeId: number | null;
  vehicleType?: BookingVehicleTypeSummaryDto | null;
  assignedVehicleId: number | null;
  assignedVehicle?: BookingAssignedVehicleSummaryDto | null;
  assignedDriverId: number | null;
  assignedDriver?: BookingAssignedDriverSummaryDto | null;
  userId: number | null;

  customerName: string;
  customerEmail: string;
  customerPhone: string;

  startDate: Date;
  endDate: Date | null;
  adultsCount: number;
  childrenCount: number;
  totalGuests: number;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  destinations: string[];
  specialNotes: string | null;

  status: BookingStatus;
  quotedAmount: number | null;
  quoteNotes: string | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<BookingResponseDto>) {
    Object.assign(this, partial);
    this.totalGuests = (this.adultsCount || 1) + (this.childrenCount || 0);
  }
}
