import { IsString, IsNotEmpty, IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReviewDto {
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  tourId: number;

  @IsString()
  @IsOptional()
  bookingRef?: string;

  @IsString()
  @IsNotEmpty()
  authorName: string;

  @IsString()
  @IsOptional()
  authorEmail?: string;

  @IsString()
  @IsOptional()
  authorCountry?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  @IsNotEmpty()
  rating: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  comment: string;

  @IsString()
  @IsOptional()
  subRatings?: string;
}

export class AdminReplyDto {
  @IsString()
  @IsNotEmpty()
  reply: string;
}

export class UpdateReviewStatusDto {
  @IsString()
  @IsNotEmpty()
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ARCHIVED';
}

export class ToggleFeaturedDto {
  @IsOptional()
  isFeatured?: boolean;
}
