export interface AgencyProfile {
  companyName: string;
  tagline?: string;
  sltdaLicenseNo?: string;
  primaryPhone: string;
  whatsappNumber: string;
  inquiryEmail: string;
  supportEmail?: string;
  officeAddress?: string;
  businessHours?: string;
  instagramUrl?: string;
  tripAdvisorUrl?: string;
}

export interface BookingPolicies {
  depositPercentage: number;
  quoteExpiryDays: number;
  minAdvanceBookingHours: number;
  taxPercentage: number;
  tourismLevyPercentage: number;
  defaultCurrency: string;
  supportedCurrencies: string[];
  freeCancellationDaysThreshold: number;
}

export interface DispatchRules {
  vehicleRequestExpiryHours: number;
  autoNotifyPartnersOnBooking: boolean;
  autoSendVoucherOnPayment: boolean;
  adminNotificationEmail?: string;
}

export interface SystemSettingsState {
  agency_profile: AgencyProfile;
  booking_policies: BookingPolicies;
  dispatch_rules: DispatchRules;
}

export interface PublicSettings {
  agencyProfile: AgencyProfile;
  currencies: string[];
  defaultCurrency: string;
}

export interface UserSessionItem {
  id: number;
  deviceName?: string;
  deviceType?: string;
  ipAddress?: string;
  location?: string;
  createdAt: string;
  expiresAt: string;
}

export interface StaffUser {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  avatar?: string;
}
