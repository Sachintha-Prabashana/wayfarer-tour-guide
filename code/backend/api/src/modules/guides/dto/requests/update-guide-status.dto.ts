import { IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateGuideStatusDto {
  @Type(() => Boolean)
  @IsBoolean()
  isActive: boolean;
}
