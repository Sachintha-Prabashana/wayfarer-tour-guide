export class GuideAssignmentItemDto {
  id: number;
  bookingReference: string;
  bookingType: string;
  status: string;
  startDate: Date;
  endDate: Date | null;
  adultsCount: number;
  childrenCount: number;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  destinations: string[];
  specialNotes: string | null;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  tour?: {
    id: number;
    title: string;
    slug: string;
    durationDays: number;
    durationNights: number;
    imageUrl?: string | null;
    itinerary?: any[];
  } | null;
  vehicleType?: {
    id: number;
    name: string;
    capacity: number;
  } | null;
  assignedVehicle?: {
    id: number;
    modelName: string;
    licensePlate: string;
    capacity: number;
  } | null;
  assignedDriver?: {
    id: number;
    name: string;
    phone: string;
    licenseNumber: string;
    avatar?: string | null;
  } | null;
  createdAt: Date;

  constructor(partial: Partial<GuideAssignmentItemDto>) {
    Object.assign(this, partial);
  }
}

export class GuidePortalProfileDto {
  id: number;
  userId: number;
  name: string;
  email: string | null;
  phone: string;
  avatar: string | null;
  bio: string | null;
  sltdaLicenseNo: string | null;
  guideType: string;
  languages: string[];
  experienceYears: number;
  rating: number;
  specialties: string[];
  dailyRateUSD: number | null;
  isActive: boolean;
  totalTrips: number;
  activeTrips: number;
  completedTrips: number;
  createdAt: Date;

  constructor(partial: Partial<GuidePortalProfileDto>) {
    Object.assign(this, partial);
  }
}
