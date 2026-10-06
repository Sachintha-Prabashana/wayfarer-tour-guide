import { z } from 'zod';

export const itineraryDaySchema = z.object({
  day: z.number().int().min(1),
  title: z.string().min(1, 'Day title is required').max(150),
  description: z.string().min(1, 'Day description is required'),
  activities: z.array(z.string()).optional().default([]),
  meals: z.array(z.string()).optional().default([]),
  accommodation: z.string().optional(),
});

export const createTourSchema = z.object({
  title: z
    .string()
    .min(1, 'Tour title is required')
    .max(150, 'Title cannot exceed 150 characters')
    .transform((val) => val.trim()),
  slug: z
    .string()
    .max(160, 'Slug cannot exceed 160 characters')
    .optional()
    .transform((val) => (val ? val.trim().toLowerCase() : undefined)),
  tourType: z.enum(['STANDARD', 'PACKAGE']).default('STANDARD'),
  description: z.string().optional().default(''),
  durationDays: z
    .number({ message: 'Duration must be a number' })
    .int()
    .min(1, 'Duration must be at least 1 day')
    .max(60, 'Duration cannot exceed 60 days'),
  durationNights: z
    .number()
    .int()
    .min(0, 'Nights cannot be negative')
    .max(60)
    .optional(),
  basePrice: z
    .number()
    .min(0, 'Base price cannot be negative')
    .optional()
    .default(0),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
  isFeatured: z.boolean().default(false),
  destinationId: z.number().nullable().optional(),
  destinationIds: z.array(z.number()).optional().default([]),
  itinerary: z.array(itineraryDaySchema).optional().default([]),
  inclusions: z.array(z.string()).optional().default([]),
  exclusions: z.array(z.string()).optional().default([]),
  images: z.array(z.string()).optional().default([]),
  imageUrl: z.string().optional(),
});

export type CreateTourSchemaInput = z.infer<typeof createTourSchema>;
export type UpdateTourSchemaInput = Partial<CreateTourSchemaInput>;
