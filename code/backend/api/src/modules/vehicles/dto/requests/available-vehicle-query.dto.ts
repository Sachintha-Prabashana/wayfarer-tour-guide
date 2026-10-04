import { IsNotEmpty, IsISO8601, IsOptional, IsInt, IsEnum, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { VehicleSource } from '../../../../common/enums/index.js';

export class AvailableVehicleQueryDto {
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
  vehicleTypeId?: number;

  @IsOptional()
  @IsEnum(VehicleSource)
  source?: VehicleSource;
}
