import {
  IsString,
  IsOptional,
  IsEnum,
  IsInt,
  IsBoolean,
  IsArray,
  Min,
  MaxLength,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { VehicleSource } from '../../../../common/enums/index.js';

export class UpdateVehicleDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'vehicleTypeId must be an integer' })
  @Min(1)
  vehicleTypeId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'partnerId must be an integer' })
  @Min(1)
  partnerId?: number;

  @IsOptional()
  @IsEnum(VehicleSource, { message: 'source must be either OWN or PARTNER' })
  source?: VehicleSource;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Model name cannot exceed 100 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  modelName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30, { message: 'License plate cannot exceed 30 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  licensePlate?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Capacity must be an integer' })
  @Min(1, { message: 'Capacity must be at least 1' })
  capacity?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [value];
      } catch {
        return [value];
      }
    }
    return value;
  })
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean({ message: 'isActive must be a boolean' })
  isActive?: boolean;
}
