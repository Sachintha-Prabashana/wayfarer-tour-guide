import { TourType, TourStatus } from '../../../../common/enums/index.js';

export class TourDestinationSummaryDto {
  id: number;
  name: string;
  slug: string;
  region: string | null;
}

export class TourResponseDto {
  id: number;
  title: string;
  slug: string;
  tourType: TourType;
  description: string | null;
  durationDays: number;
  durationNights: number;
  basePrice: number | null;
  status: TourStatus;
  isFeatured: boolean;
  imageUrl: string | null;
  destination: TourDestinationSummaryDto | null;
  destinations: TourDestinationSummaryDto[];
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<TourResponseDto>) {
    Object.assign(this, partial);
  }
}
