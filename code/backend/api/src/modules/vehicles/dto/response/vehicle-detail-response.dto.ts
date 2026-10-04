import { VehicleResponseDto } from './vehicle-response.dto.js';

export class VehicleDetailResponseDto extends VehicleResponseDto {
  bookingsCount: number;
  requestsCount: number;

  constructor(partial: Partial<VehicleDetailResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
