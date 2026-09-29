export class UserProfileResponseDto {
  id: number;
  email: string;
  name: string;
  role: string;
  avatar: string | null;
  phone: string | null;
  bio: string | null;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<UserProfileResponseDto>) {
    Object.assign(this, partial);
  }
}
