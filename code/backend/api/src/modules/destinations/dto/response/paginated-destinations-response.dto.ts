import { DestinationResponseDto } from './destination-response.dto.js';

export class PaginatedDestinationsResponseDto {
  data: DestinationResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedDestinationsResponseDto>) {
    Object.assign(this, partial);
  }
}
