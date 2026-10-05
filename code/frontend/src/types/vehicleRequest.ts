export type VehicleRequestStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED';

export interface VehicleRequestAdminResponse {
  id: number;
  bookingId: number;
  vehicleId: number;
  token: string;
  status: VehicleRequestStatus;
  respondedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  whatsappUrl: string;
  partner: {
    id: number;
    name: string;
    phone: string;
    companyName?: string | null;
  };
  vehicle: {
    id: number;
    modelName: string;
    licensePlate: string;
  };
}

export interface VehicleRequestPublicDetail {
  id: number;
  token: string;
  status: VehicleRequestStatus;
  createdAt: string;
  partner: {
    name: string;
    companyName?: string | null;
  };
  vehicle: {
    modelName: string;
    licensePlate: string;
    capacity: number;
  };
  booking: {
    bookingReference: string;
    startDate: string;
    endDate?: string | null;
    adultsCount: number;
    childrenCount: number;
    pickupLocation?: string | null;
    dropoffLocation?: string | null;
    destinations: string[];
    specialNotes?: string | null;
  };
}

export interface CreateVehicleRequestInput {
  bookingId: number;
  vehicleId: number;
}

export interface RespondVehicleRequestInput {
  decision: 'ACCEPT' | 'DECLINE';
}
