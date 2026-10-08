import { z } from 'zod';

export const createGuideSchema = z.object({
  name: z
    .string()
    .min(1, 'Guide full name is required')
    .max(100, 'Name cannot exceed 100 characters'),
  phone: z
    .string()
    .min(1, 'Phone (WhatsApp) number is required')
    .refine((val) => /^[+]?[0-9\s\-()]{7,20}$/.test(val), {
      message: 'Please enter a valid phone number (e.g. +94771234567)',
    }),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  sltdaLicenseNo: z.string().max(50).optional().or(z.literal('')),
  guideType: z.enum(['NATIONAL_GUIDE', 'SITE_GUIDE', 'CHAUFFEUR_GUIDE', 'SPECIALIST_GUIDE']),
  languages: z
    .array(z.string())
    .min(1, 'Please select at least one spoken language'),
  experienceYears: z
    .number({ message: 'Experience years is required' })
    .int('Must be a whole number of years')
    .min(0, 'Experience years cannot be negative'),
  rating: z
    .number({ message: 'Star rating is required' })
    .min(1, 'Rating must be between 1.0 and 5.0')
    .max(5, 'Rating must be between 1.0 and 5.0'),
  dailyRateUSD: z
    .number()
    .min(0, 'Daily rate cannot be negative')
    .optional(),
  avatar: z.string().optional().or(z.literal('')),
  bio: z.string().max(2000, 'Bio cannot exceed 2000 characters').optional().or(z.literal('')),
});

export type CreateGuideSchemaInput = z.infer<typeof createGuideSchema>;
export type UpdateGuideSchemaInput = Partial<CreateGuideSchemaInput>;
