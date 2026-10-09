import type { ApiBookingType } from './booking';

export interface PricingAddonItem {
  code: string;
  quantity?: number;
}

export interface CalculateQuotePayload {
  bookingType: ApiBookingType;
  tourId?: number;
  vehicleTypeId?: number;
  startDate: string;
  endDate?: string;
  adultsCount?: number;
  childrenCount?: number;
  hotelTier?: string;
  vehicleChoice?: string;
  addons?: PricingAddonItem[];
  currency?: string;
}

export interface QuoteLineItem {
  code: string;
  description: string;
  unitAmountUSD: number;
  quantity: number;
  totalAmountUSD: number;
}

export interface QuoteBreakdown {
  baseRateUSD: number;
  vehicleUpgradeUSD: number;
  hotelTierDeltaUSD: number;
  addonsUSD: number;
  childDiscountUSD: number;
  subtotalUSD: number;
  taxesAndFeesUSD: number;
  grandTotalUSD: number;
  depositRequiredUSD: number;
}

export interface QuoteCalculationResponse {
  success: boolean;
  quoteToken: string;
  expiresAt: string;
  currency: string;
  exchangeRate: number;
  durationDays: number;
  totalGuests: number;
  breakdown: QuoteBreakdown;
  lineItems: QuoteLineItem[];
  notesSummary: string;
}
