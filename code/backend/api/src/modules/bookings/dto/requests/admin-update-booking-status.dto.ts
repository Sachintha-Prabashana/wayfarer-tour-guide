import { IsNotEmpty, IsEnum } from 'class-validator';
import { BookingStatus } from '../../../../common/enums/index.js';

export class AdminUpdateBookingStatusDto {
  @IsNotEmpty({ message: 'status is required' })
  @IsEnum(BookingStatus, {
    message:
      'status must be a valid BookingStatus (NEW, QUOTED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED)',
  })
  status: BookingStatus;
}
