export class PublicVehicleTypeResponseDto {
  id: number;
  name: string;
  capacity: number;
  luggageCap: number;
  imageUrl: string | null;

  constructor(partial: Partial<PublicVehicleTypeResponseDto>) {
    Object.assign(this, partial);
  }
}
