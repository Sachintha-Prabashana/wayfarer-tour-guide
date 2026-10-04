import { TourType, TourStatus } from '../../../../common/enums/index.js';
import { ItineraryDay } from '../../interfaces/itinerary-day.interface.js';
import { TourDestinationSummaryDto } from './tour-response.dto.js';

export class TourDetailResponseDto {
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
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  imageUrl: string | null;
  images: string[];
  destination: TourDestinationSummaryDto | null;
  destinations: TourDestinationSummaryDto[];
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<TourDetailResponseDto>) {
    Object.assign(this, partial);
  }
}
