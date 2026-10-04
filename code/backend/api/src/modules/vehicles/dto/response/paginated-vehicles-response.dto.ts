import { VehicleResponseDto } from './vehicle-response.dto.js';

export class PaginatedVehiclesResponseDto {
  data: VehicleResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedVehiclesResponseDto>) {
    Object.assign(this, partial);
  }
}
