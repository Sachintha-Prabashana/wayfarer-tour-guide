import { DestinationResponseDto } from './destination-response.dto.js';

export interface TourSummary {
  id: number;
  title: string;
  slug: string;
  durationDays: number;
  durationNights: number;
  basePrice: string | number | null;
  status: string;
  imageUrl: string | null;
}

export class DestinationDetailResponseDto extends DestinationResponseDto {
  tours: TourSummary[];

  constructor(partial: Partial<DestinationDetailResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
