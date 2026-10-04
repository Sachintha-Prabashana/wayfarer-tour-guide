import { DriverResponseDto, DriverBookingSummaryDto } from './driver-response.dto.js';

export class DriverDetailResponseDto extends DriverResponseDto {
  recentBookings: DriverBookingSummaryDto[];

  constructor(partial: Partial<DriverDetailResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
