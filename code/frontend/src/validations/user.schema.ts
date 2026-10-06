import { z } from 'zod';

export { registerUserSchema, type RegisterUserSchemaInput } from './auth.schema';

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100).optional(),
  phone: z.string().optional(),
  bio: z.string().max(1000, 'Bio cannot exceed 1000 characters').optional(),
  avatar: z.string().optional(),
});

export type UpdateProfileSchemaInput = z.infer<typeof updateProfileSchema>;

// Legacy type alias support
export type RegisterUserInput = z.infer<typeof import('./auth.schema').registerUserSchema>;
