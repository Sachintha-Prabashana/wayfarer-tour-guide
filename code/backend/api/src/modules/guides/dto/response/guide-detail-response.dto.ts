import { GuideResponseDto } from './guide-response.dto.js';

export class GuideRecentBookingDto {
  id: number;
  bookingReference: string;
  customerName: string;
  startDate: Date;
  endDate: Date | null;
  status: string;
}

export class GuideDetailResponseDto extends GuideResponseDto {
  recentBookings: GuideRecentBookingDto[];

  constructor(partial: Partial<GuideDetailResponseDto>) {
    super(partial);
    this.recentBookings = partial.recentBookings || [];
  }
}
