import { TourResponseDto } from './tour-response.dto.js';

export class PaginatedToursResponseDto {
  data: TourResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedToursResponseDto>) {
    Object.assign(this, partial);
  }
}
