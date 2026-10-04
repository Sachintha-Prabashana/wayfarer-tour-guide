export class DestinationResponseDto {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  region: string | null;
  isFeatured: boolean;
  toursCount?: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<DestinationResponseDto>) {
    Object.assign(this, partial);
  }
}
