import { IsNotEmpty, IsNumber, IsOptional, IsString, Min, MaxLength } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class AdminQuoteBookingDto {
  @IsNotEmpty({ message: 'quotedAmount is required' })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'quotedAmount must be a valid decimal amount' })
  @Min(0, { message: 'quotedAmount cannot be negative' })
  quotedAmount: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  quoteNotes?: string;
}
