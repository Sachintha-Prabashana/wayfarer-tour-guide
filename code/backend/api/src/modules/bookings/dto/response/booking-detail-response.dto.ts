import { BookingResponseDto } from './booking-response.dto.js';

export class BookingReviewSummaryDto {
  id: number;
  rating: number;
  comment: string;
  status: string;
  reviewToken: string;
  createdAt: Date;
}

export class BookingDetailResponseDto extends BookingResponseDto {
  review?: BookingReviewSummaryDto | null;

  constructor(partial: Partial<BookingDetailResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
