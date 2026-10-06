import { z } from 'zod';

export const createPartnerSchema = z.object({
  name: z
    .string()
    .min(1, 'Partner contact name is required')
    .max(100, 'Name cannot exceed 100 characters'),
  phone: z
    .string()
    .min(1, 'Contact phone number is required')
    .refine((val) => /^[+]?[0-9\s\-()]{7,20}$/.test(val), {
      message: 'Please enter a valid phone number format',
    }),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  companyName: z.string().max(100).optional().or(z.literal('')),
  address: z.string().max(255).optional().or(z.literal('')),
  isActive: z.boolean(),
});

export type CreatePartnerSchemaInput = z.infer<typeof createPartnerSchema>;
export type UpdatePartnerSchemaInput = Partial<CreatePartnerSchemaInput>;
