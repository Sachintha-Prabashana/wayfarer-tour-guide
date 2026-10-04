import { PartnerResponseDto } from './partner-response.dto.js';

export class PaginatedPartnersResponseDto {
  data: PartnerResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  constructor(partial: Partial<PaginatedPartnersResponseDto>) {
    Object.assign(this, partial);
  }
}
