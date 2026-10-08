export class GuideResponseDto {
  id: number;
  userId?: number;
  name: string;
  phone: string;
  email: string | null;
  sltdaLicenseNo: string | null;
  guideType: string;
  languages: string[];
  experienceYears: number;
  rating: number;
  avatar: string | null;
  bio: string | null;
  specialties: string[];
  dailyRateUSD: number | null;
  isActive: boolean;
  bookingsCount: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<GuideResponseDto>) {
    Object.assign(this, partial);
  }
}
