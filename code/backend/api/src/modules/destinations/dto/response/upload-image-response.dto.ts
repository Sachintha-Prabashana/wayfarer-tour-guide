export class UploadImageResponseDto {
  url: string;
  imageUrl: string;
  publicId: string;

  constructor(url: string, publicId: string) {
    this.url = url;
    this.imageUrl = url;
    this.publicId = publicId;
  }
}
