import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsInt,
  Min,
  Max,
  IsNumber,
  IsBoolean,
  IsArray,
  IsUrl,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type, Transform, plainToInstance } from 'class-transformer';
import { TourType, TourStatus } from '../../../../common/enums/index.js';

export class ItineraryDayDto {
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  day: number;

  @IsString()
  @IsNotEmpty({ message: 'Itinerary day title is required' })
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty({ message: 'Itinerary day description is required' })
  description: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  activities?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  meals?: string[];

  @IsOptional()
  @IsString()
  accommodation?: string;
}

export class CreateTourDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(150, { message: 'Title cannot exceed 150 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(160, { message: 'Slug cannot exceed 160 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  slug?: string;

  @IsOptional()
  @IsEnum(TourType, { message: 'tourType must be STANDARD or PACKAGE' })
  tourType?: TourType;

  @IsOptional()
  @IsString()
  description?: string;

  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsInt({ message: 'durationDays must be an integer' })
  @Min(1, { message: 'durationDays must be at least 1' })
  @Max(60, { message: 'durationDays cannot exceed 60' })
  durationDays: number;

  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsInt({ message: 'durationNights must be an integer' })
  @Min(0, { message: 'durationNights cannot be negative' })
  @Max(60, { message: 'durationNights cannot exceed 60' })
  durationNights?: number;

  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsNumber({}, { message: 'basePrice must be a valid number' })
  @Min(0, { message: 'basePrice cannot be negative' })
  basePrice?: number;

  @IsOptional()
  @IsEnum(TourStatus, { message: 'status must be DRAFT, PUBLISHED, or ARCHIVED' })
  status?: TourStatus;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean({ message: 'isFeatured must be a boolean' })
  isFeatured?: boolean;

  @IsOptional()
  @Transform(({ value }) => {
    let parsed = value;
    if (typeof value === 'string') {
      try {
        parsed = JSON.parse(value);
      } catch {
        parsed = value;
      }
    }
    if (Array.isArray(parsed)) {
      return plainToInstance(ItineraryDayDto, parsed);
    }
    return parsed;
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItineraryDayDto)
  itinerary?: ItineraryDayDto[];

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return [value];
      }
    }
    return value;
  })
  @IsArray()
  @IsString({ each: true })
  inclusions?: string[];

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return [value];
      }
    }
    return value;
  })
  @IsArray()
  @IsString({ each: true })
  exclusions?: string[];

  @IsOptional()
  @IsUrl({}, { message: 'imageUrl must be a valid URL' })
  imageUrl?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return [value];
      }
    }
    return value;
  })
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== '' ? Number(value) : value,
  )
  @IsInt({ message: 'destinationId must be an integer' })
  destinationId?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value).map(Number);
      } catch {
        return [Number(value)];
      }
    }
    return Array.isArray(value) ? value.map(Number) : value;
  })
  @IsArray()
  @IsInt({ each: true })
  destinationIds?: number[];
}
