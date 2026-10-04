import { BookingResponseDto } from './booking-response.dto.js';

export class PaginatedBookingsResponseDto {
  data: BookingResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedBookingsResponseDto>) {
    Object.assign(this, partial);
  }
}
