import {
  IsEnum,
  IsISO8601,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BookingType } from '../../../common/enums/index.js';

export class AddonItemDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity?: number = 1;
}

export class CalculateQuoteDto {
  @IsNotEmpty({ message: 'bookingType is required' })
  @IsEnum(BookingType, {
    message: 'bookingType must be STANDARD_TOUR, CUSTOM_TOUR, or VEHICLE_ONLY',
  })
  bookingType: BookingType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  tourId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  vehicleTypeId?: number;

  @IsNotEmpty({ message: 'startDate is required' })
  @IsISO8601({}, { message: 'startDate must be a valid ISO 8601 date string' })
  startDate: string;

  @IsOptional()
  @IsISO8601({}, { message: 'endDate must be a valid ISO 8601 date string' })
  endDate?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  adultsCount?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  childrenCount?: number = 0;

  @IsOptional()
  @IsString()
  hotelTier?: string; // 'luxury-5star' | 'premium-4star' | 'standard-3star'

  @IsOptional()
  @IsString()
  vehicleChoice?: string; // 'kdh-van' | 'prado-suv'

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => AddonItemDto)
  addons?: AddonItemDto[];

  @IsOptional()
  @IsString()
  currency?: string = 'USD';
}
