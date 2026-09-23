export type BookingStatus =
  | 'new'
  | 'contacted'
  | 'quoted'
  | 'confirmed'
  | 'vehicle_assigned'
  | 'driver_assigned'
  | 'completed'
  | 'cancelled';

export type BookingType = 'standard_tour' | 'custom_tour' | 'inquiry';

export type HotelTier = 'luxury-5star' | 'premium-4star' | 'standard-3star' | 'boutique_heritage';

export type VehicleCategory = 'sedan' | 'van' | 'suv' | 'bus';

export interface AssignedVehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  regNumber: string;
  model: string;
  capacityPax: string;
  image?: string;
}

export interface ChauffeurDriver {
  id: string;
  name: string;
  phone: string;
  email?: string;
  licenseNo: string;
  experienceYears: number;
  languages: string[];
  rating: number;
  avatar: string;
  status: 'available' | 'on_tour' | 'off_duty';
}

export interface BookingActivityLog {
  id: string;
  timestamp: string;
  action: string;
  performedBy: string;
  note?: string;
}

export interface BookingItem {
  id: string;
  referenceId: string;
  type: BookingType;
  createdAt: string;
  status: BookingStatus;

  // Customer Dossier
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry?: string;
  preferredContact: 'whatsapp' | 'email' | 'phone';

  // Travel Details
  tourId?: string;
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
  depositPaidUSD?: number;
  paymentStatus: 'pending' | 'deposit_paid' | 'fully_paid' | 'refunded';

  // Assignments
  assignedVehicle?: AssignedVehicle | null;
  assignedDriver?: ChauffeurDriver | null;

  // History Log
  activityLogs: BookingActivityLog[];
}
