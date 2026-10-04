import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsUrl,
  IsBoolean,
  MaxLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateVehicleTypeDto {
  @IsString()
  @IsNotEmpty({ message: 'Vehicle type name is required' })
  @MaxLength(50, { message: 'Name cannot exceed 50 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsInt({ message: 'Capacity must be an integer' })
  @Min(1, { message: 'Passenger capacity must be at least 1' })
  @Max(100, { message: 'Passenger capacity cannot exceed 100' })
  capacity: number;

  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsInt({ message: 'Luggage capacity must be an integer' })
  @Min(0, { message: 'Luggage capacity cannot be negative' })
  @Max(100, { message: 'Luggage capacity cannot exceed 100' })
  luggageCap?: number;

  @IsOptional()
  @IsUrl({}, { message: 'imageUrl must be a valid URL' })
  imageUrl?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean({ message: 'isActive must be a boolean' })
  isActive?: boolean;
}
