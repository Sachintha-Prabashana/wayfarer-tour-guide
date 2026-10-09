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

export class QuoteResponseDto {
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

  constructor(partial: Partial<QuoteResponseDto>) {
    Object.assign(this, partial);
  }
}
