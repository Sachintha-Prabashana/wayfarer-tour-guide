import { z } from 'zod';

export const createVehicleSchema = z
  .object({
    modelName: z
      .string()
      .min(1, 'Model name is required')
      .max(100, 'Model name cannot exceed 100 characters'),
    licensePlate: z
      .string()
      .min(1, 'License plate number is required')
      .max(30, 'License plate cannot exceed 30 characters'),
    capacity: z
      .number({ message: 'Capacity must be a number' })
      .int()
      .min(1, 'Passenger capacity must be at least 1'),
    vehicleTypeId: z
      .number({ message: 'Please select a vehicle category' })
      .int()
      .min(1, 'Vehicle category is required'),
    source: z.enum(['OWN', 'PARTNER'] as const, {
      message: 'Please select vehicle source (OWN or PARTNER)',
    }),
    partnerId: z.number().nullable().optional(),
    isActive: z.boolean(),
  })
  .refine(
    (data) => {
      if (data.source === 'PARTNER') {
        return !!data.partnerId && data.partnerId > 0;
      }
      return true;
    },
    {
      message: 'Partner is required when vehicle source is set to PARTNER',
      path: ['partnerId'],
    },
  );

export type CreateVehicleSchemaInput = z.infer<typeof createVehicleSchema>;
export type UpdateVehicleSchemaInput = Partial<CreateVehicleSchemaInput>;
