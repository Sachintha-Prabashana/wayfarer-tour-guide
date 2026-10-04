import { IsNotEmpty, IsISO8601, IsOptional } from 'class-validator';

export class AvailableDriverQueryDto {
  @IsNotEmpty({ message: 'startDate is required' })
  @IsISO8601({}, { message: 'startDate must be a valid ISO 8601 date string' })
  startDate: string;

  @IsOptional()
  @IsISO8601({}, { message: 'endDate must be a valid ISO 8601 date string' })
  endDate?: string;
}
