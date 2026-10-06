import { IsOptional, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class AdminAssignFleetDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  assignedVehicleId?: number | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  assignedDriverId?: number | null;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  assignedGuideId?: number | null;
}
