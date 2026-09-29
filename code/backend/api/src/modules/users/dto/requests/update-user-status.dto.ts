import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateUserStatusDto {
  @IsNotEmpty({ message: 'isActive status is required' })
  @IsBoolean()
  isActive: boolean;
}
