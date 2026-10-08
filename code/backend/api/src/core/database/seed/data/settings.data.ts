export interface SeedSystemSetting {
  group: string;
  key: string;
  description: string;
  value: Record<string, any>;
}

export const defaultSystemSettings: SeedSystemSetting[] = [
  {
    group: 'general',
    key: 'agency_profile',
    description: 'Agency branding, contact, and legal identity',
    value: {
      companyName: 'Wayfarer Ceylon Private Ltd',
      tagline: 'Bespoke Sri Lankan Journeys & Chauffeured Travel',
      sltdaLicenseNo: 'SLTDA/SQA/PRO/01294',
      primaryPhone: '+94 77 123 4567',
      whatsappNumber: '+94 77 123 4567',
      inquiryEmail: 'concierge@wayfarer.lk',
      supportEmail: 'support@wayfarer.lk',
      officeAddress: 'Level 14, West Tower, World Trade Center, Colombo 01, Sri Lanka',
      businessHours: '24/7 Operations & Concierge Desk',
      instagramUrl: 'https://instagram.com/wayfarer_ceylon',
      tripAdvisorUrl: 'https://tripadvisor.com/wayfarer_ceylon',
    },
  },
  {
    group: 'operations',
    key: 'booking_policies',
    description: 'Booking deposit, cancellation, taxes, and currencies',
    value: {
      depositPercentage: 20,
      quoteExpiryDays: 7,
      minAdvanceBookingHours: 24,
      taxPercentage: 18,
      tourismLevyPercentage: 1,
      defaultCurrency: 'USD',
      supportedCurrencies: ['USD', 'LKR', 'EUR', 'GBP', 'AUD'],
      freeCancellationDaysThreshold: 14,
    },
  },
  {
    group: 'operations',
    key: 'dispatch_rules',
    description: 'Fleet partner dispatch automation and alert recipient',
    value: {
      vehicleRequestExpiryHours: 24,
      autoNotifyPartnersOnBooking: true,
      autoSendVoucherOnPayment: true,
      adminNotificationEmail: 'ops@wayfarer.lk',
    },
  },
];
