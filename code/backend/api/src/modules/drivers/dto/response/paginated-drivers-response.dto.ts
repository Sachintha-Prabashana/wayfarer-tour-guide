import { DriverResponseDto } from './driver-response.dto.js';

export class PaginatedDriversResponseDto {
  data: DriverResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedDriversResponseDto>) {
    Object.assign(this, partial);
  }
}
