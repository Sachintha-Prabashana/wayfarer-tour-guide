import { IsISO8601, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AvailableGuideQueryDto {
  @IsISO8601()
  @IsNotEmpty()
  startDate: string;

  @IsISO8601()
  @IsOptional()
  endDate?: string;

  @IsOptional()
  @IsString()
  guideType?: string;

  @IsOptional()
  @IsString()
  language?: string;
}
