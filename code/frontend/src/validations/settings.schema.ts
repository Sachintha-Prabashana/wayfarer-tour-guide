import { z } from 'zod';

const phoneRegex = /^[+]?[0-9\s\-()]{7,20}$/;

// 1. Agency Profile Schema
export const agencyProfileSchema = z.object({
  companyName: z
    .string()
    .min(2, 'Company legal name is required')
    .max(100, 'Company name cannot exceed 100 characters'),
  tagline: z.string().max(150, 'Tagline cannot exceed 150 characters').optional().or(z.literal('')),
  sltdaLicenseNo: z.string().max(50, 'License number cannot exceed 50 characters').optional().or(z.literal('')),
  primaryPhone: z
    .string()
    .min(1, 'Primary contact phone is required')
    .regex(phoneRegex, 'Please enter a valid phone number format (e.g. +94 77 123 4567)'),
  whatsappNumber: z
    .string()
    .min(1, 'WhatsApp concierge hotline is required')
    .regex(phoneRegex, 'Please enter a valid WhatsApp phone number'),
  inquiryEmail: z
    .string()
    .min(1, 'Guest inquiry email is required')
    .email('Please enter a valid email address (e.g. concierge@wayfarer.lk)'),
  supportEmail: z
    .string()
    .email('Please enter a valid support email')
    .optional()
    .or(z.literal('')),
  officeAddress: z.string().max(255, 'Office address cannot exceed 255 characters').optional().or(z.literal('')),
  businessHours: z.string().max(100, 'Business hours description cannot exceed 100 characters').optional().or(z.literal('')),
  instagramUrl: z
    .string()
    .url('Must be a valid URL starting with http:// or https://')
    .optional()
    .or(z.literal('')),
  tripAdvisorUrl: z
    .string()
    .url('Must be a valid URL starting with http:// or https://')
    .optional()
    .or(z.literal('')),
});

export type AgencyProfileInput = z.infer<typeof agencyProfileSchema>;

// 2. Booking Policies Schema
export const bookingPoliciesSchema = z.object({
  depositPercentage: z
    .number({ message: 'Deposit percentage must be a number' })
    .min(0, 'Deposit cannot be less than 0%')
    .max(100, 'Deposit cannot exceed 100%'),
  quoteExpiryDays: z
    .number({ message: 'Quote expiry must be a number' })
    .int('Must be a whole number of days')
    .min(1, 'Quote expiry must be at least 1 day')
    .max(60, 'Quote expiry cannot exceed 60 days'),
  minAdvanceBookingHours: z
    .number({ message: 'Advance booking notice must be a number' })
    .int('Must be a whole number of hours')
    .min(1, 'Minimum advance notice must be at least 1 hour')
    .max(168, 'Notice cannot exceed 168 hours (7 days)'),
  taxPercentage: z
    .number({ message: 'Tax percentage must be a number' })
    .min(0, 'Tax cannot be less than 0%')
    .max(50, 'Tax percentage cannot exceed 50%'),
  tourismLevyPercentage: z
    .number({ message: 'Tourism levy must be a number' })
    .min(0, 'TDL cannot be less than 0%')
    .max(10, 'TDL cannot exceed 10%'),
  freeCancellationDaysThreshold: z
    .number({ message: 'Cancellation window must be a number' })
    .int('Must be a whole number of days')
    .min(0, 'Cancellation threshold cannot be negative')
    .max(60, 'Cancellation threshold cannot exceed 60 days'),
  defaultCurrency: z.string().length(3, 'Default currency must be a 3-letter currency code (e.g. USD)'),
  supportedCurrencies: z
    .array(z.string())
    .min(1, 'At least one supported guest currency must be selected'),
});

export type BookingPoliciesInput = z.infer<typeof bookingPoliciesSchema>;

// 3. Dispatch Automation Schema
export const dispatchRulesSchema = z.object({
  vehicleRequestExpiryHours: z
    .number({ message: 'Expiry hours must be a number' })
    .int('Must be a whole number of hours')
    .min(1, 'Expiry notice must be at least 1 hour')
    .max(72, 'Expiry notice cannot exceed 72 hours (3 days)'),
  autoNotifyPartnersOnBooking: z.boolean(),
  autoSendVoucherOnPayment: z.boolean(),
  adminNotificationEmail: z
    .string()
    .email('Please enter a valid alert destination email')
    .optional()
    .or(z.literal('')),
});

export type DispatchRulesInput = z.infer<typeof dispatchRulesSchema>;

