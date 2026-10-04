import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsBoolean,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateDestinationDto {
  @IsNotEmpty({ message: 'Destination name is required' })
  @IsString()
  @MinLength(2, { message: 'Destination name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Destination name cannot exceed 100 characters' })
  @Transform(({ value }: { value: string }) => value?.trim())
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(120, { message: 'Slug cannot exceed 120 characters' })
  @Transform(({ value }: { value?: string }) => value?.trim().toLowerCase())
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000, { message: 'Description cannot exceed 5000 characters' })
  description?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Region cannot exceed 100 characters' })
  region?: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
