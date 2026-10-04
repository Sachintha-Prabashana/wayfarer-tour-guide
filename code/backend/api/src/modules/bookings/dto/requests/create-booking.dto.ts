import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsInt,
  IsArray,
  IsEmail,
  IsISO8601,
  Min,
  MaxLength,
  Matches,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { BookingType } from '../../../../common/enums/index.js';

export class CreateBookingDto {
  @IsNotEmpty({ message: 'bookingType is required' })
  @IsEnum(BookingType, {
    message: 'bookingType must be STANDARD_TOUR, CUSTOM_TOUR, or VEHICLE_ONLY',
  })
  bookingType: BookingType;

  // STANDARD_TOUR: required
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  tourId?: number;

  // All types: required
  @IsNotEmpty({ message: 'vehicleTypeId is required' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  vehicleTypeId: number;

  // Trip Dates
  @IsNotEmpty({ message: 'startDate is required' })
  @IsISO8601({}, { message: 'startDate must be a valid ISO 8601 date string' })
  startDate: string;

  // CUSTOM_TOUR / VEHICLE_ONLY: optional or required
  @IsOptional()
  @IsISO8601({}, { message: 'endDate must be a valid ISO 8601 date string' })
  endDate?: string;

  // Guests
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1, { message: 'adultsCount must be at least 1' })
  adultsCount?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0, { message: 'childrenCount cannot be negative' })
  childrenCount?: number = 0;

  // VEHICLE_ONLY / Transfers
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  pickupLocation?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  dropoffLocation?: string;

  // CUSTOM_TOUR
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  destinations?: string[];

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  specialNotes?: string;

  // Customer Details (Mandatory for Guest, Optional for Authenticated User)
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  customerName?: string;

  @IsOptional()
  @IsEmail({}, { message: 'customerEmail must be a valid email address' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  customerEmail?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    const cleaned = value.trim().replace(/[\s-]/g, '');
    if (cleaned.startsWith('0') && cleaned.length === 10) {
      return '+94' + cleaned.substring(1);
    }
    return cleaned;
  })
  @Matches(/^\+?[1-9]\d{1,14}$/, {
    message: 'customerPhone must be a valid phone number (e.g. +94771234567 or 0771234567)',
  })
  customerPhone?: string;
}
