import { GuideResponseDto } from './guide-response.dto.js';

export class PaginatedGuidesResponseDto {
  data: GuideResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedGuidesResponseDto>) {
    Object.assign(this, partial);
  }
}
