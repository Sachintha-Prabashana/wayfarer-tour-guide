export class PublicProfileResponseDto {
  id: number;
  name: string;
  role: string;
  avatar: string | null;
  bio: string | null;
  createdAt: Date;

  constructor(partial: Partial<PublicProfileResponseDto>) {
    Object.assign(this, partial);
  }
}
