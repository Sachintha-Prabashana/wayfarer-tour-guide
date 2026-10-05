import { z } from 'zod';

/**
 * Endpoint Schema for POST /destinations (Create Destination)
 */
export const createDestinationSchema = z.object({
  name: z
    .string({ error: 'Destination name is required' })
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  slug: z
    .string()
    .trim()
    .max(120, 'Slug cannot exceed 120 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens (e.g. sigiriya-rock)')
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .max(5000, 'Description cannot exceed 5000 characters')
    .optional()
    .or(z.literal('')),
  imageUrl: z
    .string()
    .url('Image URL must be a valid web address')
    .optional()
    .or(z.literal('')),
  region: z
    .string()
    .max(100, 'Region cannot exceed 100 characters')
    .optional()
    .or(z.literal('')),
  isFeatured: z.boolean(),
});

export type CreateDestinationSchemaInput = z.infer<typeof createDestinationSchema>;

/**
 * Endpoint Schema for PATCH /destinations/:id (Update Destination)
 */
export const updateDestinationSchema = createDestinationSchema.partial();
export type UpdateDestinationSchemaInput = z.infer<typeof updateDestinationSchema>;

/**
 * Endpoint Schema for GET /destinations (Destination Query Filters)
 */
export const destinationQuerySchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
  search: z.string().optional(),
  region: z.string().optional(),
  isFeatured: z.boolean().optional(),
});

export type DestinationQuerySchemaInput = z.infer<typeof destinationQuerySchema>;
