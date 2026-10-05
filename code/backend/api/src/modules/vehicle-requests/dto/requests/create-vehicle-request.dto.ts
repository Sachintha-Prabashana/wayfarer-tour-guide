import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateVehicleRequestDto {
  @Type(() => Number)
  @IsInt({ message: 'bookingId must be an integer' })
  @Min(1, { message: 'bookingId must be a positive integer' })
  bookingId!: number;

  @Type(() => Number)
  @IsInt({ message: 'vehicleId must be an integer' })
  @Min(1, { message: 'vehicleId must be a positive integer' })
  vehicleId!: number;
}
