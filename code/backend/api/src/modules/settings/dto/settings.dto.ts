import { IsString, IsNotEmpty, IsOptional, IsEmail, IsNumber, Min, Max, IsArray, IsBoolean } from 'class-validator';

export class AgencyProfileDto {
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsOptional()
  tagline?: string;

  @IsString()
  @IsOptional()
  sltdaLicenseNo?: string;

  @IsString()
  @IsNotEmpty()
  primaryPhone: string;

  @IsString()
  @IsNotEmpty()
  whatsappNumber: string;

  @IsEmail()
  @IsNotEmpty()
  inquiryEmail: string;

  @IsEmail()
  @IsOptional()
  supportEmail?: string;

  @IsString()
  @IsOptional()
  officeAddress?: string;

  @IsString()
  @IsOptional()
  businessHours?: string;

  @IsString()
  @IsOptional()
  instagramUrl?: string;

  @IsString()
  @IsOptional()
  tripAdvisorUrl?: string;
}

export class BookingPoliciesDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  depositPercentage: number;

  @IsNumber()
  @Min(1)
  @Max(90)
  quoteExpiryDays: number;

  @IsNumber()
  @Min(1)
  @Max(168)
  minAdvanceBookingHours: number;

  @IsNumber()
  @Min(0)
  @Max(50)
  taxPercentage: number;

  @IsNumber()
  @Min(0)
  @Max(10)
  tourismLevyPercentage: number;

  @IsString()
  defaultCurrency: string;

  @IsArray()
  supportedCurrencies: string[];

  @IsNumber()
  @Min(1)
  freeCancellationDaysThreshold: number;
}

export class DispatchRulesDto {
  @IsNumber()
  @Min(1)
  @Max(72)
  vehicleRequestExpiryHours: number;

  @IsBoolean()
  autoNotifyPartnersOnBooking: boolean;

  @IsBoolean()
  autoSendVoucherOnPayment: boolean;

  @IsString()
  @IsOptional()
  adminNotificationEmail?: string;
}
