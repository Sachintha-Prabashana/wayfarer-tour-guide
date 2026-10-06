export type ApiBookingStatus =
  | 'NEW'
  | 'QUOTED'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type BookingStatus =
  | 'NEW'
  | 'QUOTED'
  | 'CONFIRMED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'new'
  | 'contacted'
  | 'quoted'
  | 'confirmed'
  | 'vehicle_assigned'
  | 'driver_assigned'
  | 'completed'
  | 'cancelled';

export type ApiBookingType = 'STANDARD_TOUR' | 'CUSTOM_TOUR' | 'VEHICLE_ONLY';

export type BookingType =
  | 'STANDARD_TOUR'
  | 'CUSTOM_TOUR'
  | 'VEHICLE_ONLY'
  | 'standard_tour'
  | 'custom_tour'
  | 'inquiry';

export type HotelTier = 'luxury-5star' | 'premium-4star' | 'standard-3star' | 'boutique_heritage';

export type VehicleCategory = 'sedan' | 'van' | 'suv' | 'bus';

export interface AssignedVehicle {
  id: string | number;
  name: string;
  category?: VehicleCategory;
  regNumber?: string;
  licensePlate?: string;
  model?: string;
  modelName?: string;
  capacityPax?: string | number;
  image?: string;
}

export interface ChauffeurDriver {
  id: string | number;
  name: string;
  phone: string;
  email?: string;
  licenseNo?: string;
  licenseNumber?: string;
  experienceYears?: number;
  languages?: string[];
  rating?: number;
  avatar?: string;
  status?: 'available' | 'on_tour' | 'off_duty';
}

export interface BookingActivityLog {
  id: string;
  timestamp: string;
  action: string;
  performedBy: string;
  note?: string;
}

export interface BookingTourSummary {
  id: number;
  title: string;
  slug: string;
  durationDays: number;
  imageUrl: string | null;
}

export interface BookingVehicleTypeSummary {
  id: number;
  name: string;
  capacity: number;
}

export interface BookingAssignedVehicleSummary {
  id: number;
  modelName: string;
  licensePlate: string;
  source: string;
}

export interface BookingAssignedDriverSummary {
  id: number;
  name: string;
  phone: string;
}

export interface BookingReviewSummary {
  id: number;
  rating: number;
  comment: string;
  status: string;
  reviewToken: string;
  createdAt: string;
}

export interface AssignedTourGuide {
  id: string | number;
  name: string;
  phone: string;
  email?: string | null;
  sltdaLicenseNo?: string | null;
  guideType?: string;
  languages?: string[];
  avatar?: string | null;
  rating?: number;
}

export interface BookingResponse {
  id: number;
  bookingReference: string;
  bookingType: ApiBookingType;
  tourId: number | null;
  tour?: BookingTourSummary | null;
  vehicleTypeId: number | null;
  vehicleType?: BookingVehicleTypeSummary | null;
  assignedVehicleId: number | null;
  assignedVehicle?: BookingAssignedVehicleSummary | null;
  assignedDriverId: number | null;
  assignedDriver?: BookingAssignedDriverSummary | null;
  assignedGuideId: number | null;
  assignedGuide?: AssignedTourGuide | null;
  userId: number | null;

  customerName: string;
  customerEmail: string;
  customerPhone: string;

  startDate: string;
  endDate: string | null;
  adultsCount: number;
  childrenCount: number;
  totalGuests: number;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  destinations: string[];
  specialNotes: string | null;

  status: ApiBookingStatus;
  quotedAmount: number | null;
  quoteNotes: string | null;
  createdAt: string;
  updatedAt: string;
  review?: BookingReviewSummary | null;
}

export type BookingDetailResponse = BookingResponse;

export interface PaginatedBookingsResponse {
  data: BookingResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateBookingPayload {
  bookingType: ApiBookingType;
  tourId?: number;
  vehicleTypeId: number;
  startDate: string;
  endDate?: string;
  adultsCount?: number;
  childrenCount?: number;
  pickupLocation?: string;
  dropoffLocation?: string;
  destinations?: string[];
  specialNotes?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
}

export interface BookingQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: ApiBookingStatus;
  bookingType?: ApiBookingType;
  startDate?: string;
  endDate?: string;
}

export interface GuestLookupQueryParams {
  bookingReference: string;
  customerEmail: string;
}

export interface GuestCancelPayload {
  bookingReference: string;
  customerEmail: string;
  cancellationReason?: string;
}

export interface AdminQuotePayload {
  quotedAmount: number;
  quoteNotes?: string;
}

export interface AdminAssignFleetPayload {
  assignedVehicleId?: number | null;
  assignedDriverId?: number | null;
  assignedGuideId?: number | null;
}

export interface AdminUpdateStatusPayload {
  status: ApiBookingStatus;
}

// Frontend composite display item (supports both API response format and legacy table fields)
export interface BookingItem {
  id: string | number;
  referenceId: string;
  type: BookingType;
  createdAt: string;
  status: BookingStatus;

  // Customer Dossier
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry?: string;
  preferredContact?: 'whatsapp' | 'email' | 'phone';

  // Travel Details
  tourId?: string | number;
  tourTitle: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  adultsCount: number;
  childrenCount: number;
  hotelTier?: HotelTier;
  destinationsList?: string[];

  // Logistics & Preferences
  requestedVehicleType: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  flightNumber?: string;
  specialNotes?: string;
  dietaryRequirements?: string;

  // Financials
  quotedPriceUSD: number;
  quoteNotes?: string | null;
  depositRequiredUSD?: number;
  depositPaidUSD?: number;
  paymentStatus?: 'pending' | 'deposit_paid' | 'fully_paid' | 'refunded';

  // Assignments
  assignedVehicle?: AssignedVehicle | null;
  assignedDriver?: ChauffeurDriver | null;
  assignedGuide?: AssignedTourGuide | null;

  // History Log
  activityLogs?: BookingActivityLog[];
}
