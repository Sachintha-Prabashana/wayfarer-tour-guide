import { z } from 'zod';

export const createBookingSchema = z.object({
  bookingType: z.enum(['STANDARD_TOUR', 'CUSTOM_TOUR', 'VEHICLE_ONLY']),
  tourId: z.number().int().positive().optional(),
  vehicleTypeId: z
    .number({ message: 'Please select a vehicle category' })
    .int()
    .positive('Vehicle category is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  adultsCount: z.number().int().min(1, 'At least 1 adult is required').default(1),
  childrenCount: z.number().int().min(0).default(0),
  pickupLocation: z.string().optional(),
  dropoffLocation: z.string().optional(),
  destinations: z.array(z.string()).optional().default([]),
  specialNotes: z.string().max(1000).optional(),
  customerName: z.string().min(2, 'Customer name is required').optional().or(z.literal('')),
  customerEmail: z.string().email('Valid customer email is required').optional().or(z.literal('')),
  customerPhone: z.string().min(7, 'Valid customer contact number is required').optional().or(z.literal('')),
});

export type CreateBookingSchemaInput = z.infer<typeof createBookingSchema>;

export const adminQuoteSchema = z.object({
  quotedAmount: z
    .number({ message: 'Quoted amount must be a number' })
    .min(1, 'Quoted amount must be greater than 0 USD'),
  quoteNotes: z.string().optional().default(''),
});

export type AdminQuoteSchemaInput = z.infer<typeof adminQuoteSchema>;

export const assignFleetSchema = z.object({
  assignedVehicleId: z.number().nullable().optional(),
  assignedDriverId: z.number().nullable().optional(),
  assignedGuideId: z.number().nullable().optional(),
});

export type AssignFleetSchemaInput = z.infer<typeof assignFleetSchema>;
