import { IsEnum, IsNotEmpty } from 'class-validator';
import { TourStatus } from '../../../../common/enums/index.js';

export class UpdateTourStatusDto {
  @IsNotEmpty({ message: 'status is required' })
  @IsEnum(TourStatus, { message: 'status must be DRAFT, PUBLISHED, or ARCHIVED' })
  status: TourStatus;
}
