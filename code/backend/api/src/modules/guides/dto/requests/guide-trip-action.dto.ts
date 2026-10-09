import { IsString, IsOptional, IsIn } from 'class-validator';

export class GuideTripActionDto {
  @IsOptional()
  @IsString()
  @IsIn(['ACKNOWLEDGED', 'IN_PROGRESS', 'COMPLETED', 'DELAYED'])
  status?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  actionType?: 'ACKNOWLEDGE' | 'START_TRIP' | 'COMPLETE_TRIP' | 'ADD_NOTE';
}
