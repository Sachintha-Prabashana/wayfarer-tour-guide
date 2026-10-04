import { TourDetailResponseDto } from './tour-detail-response.dto.js';

export class AdminTourResponseDto extends TourDetailResponseDto {
  bookingsCount: number;

  constructor(partial: Partial<AdminTourResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
