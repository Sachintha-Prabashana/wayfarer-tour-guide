import { z } from 'zod';

export const createVehicleTypeSchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .max(50, 'Category name cannot exceed 50 characters'),
  capacity: z
    .number({ message: 'Seat capacity must be a number' })
    .int()
    .min(1, 'Passenger seat capacity must be at least 1')
    .max(100, 'Passenger capacity cannot exceed 100'),
  luggageCap: z
    .number({ message: 'Luggage capacity must be a number' })
    .int()
    .min(0, 'Luggage capacity cannot be negative')
    .max(100, 'Luggage capacity cannot exceed 100'),
  isActive: z.boolean(),
});

export type CreateVehicleTypeSchemaInput = z.infer<typeof createVehicleTypeSchema>;
export type UpdateVehicleTypeSchemaInput = Partial<CreateVehicleTypeSchemaInput>;
