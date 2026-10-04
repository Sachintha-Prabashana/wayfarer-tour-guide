import { PartnerResponseDto, PartnerVehicleSummaryDto } from './partner-response.dto.js';

export class PartnerDetailResponseDto extends PartnerResponseDto {
  vehicles: PartnerVehicleSummaryDto[];

  constructor(partial: Partial<PartnerDetailResponseDto>) {
    super(partial);
    Object.assign(this, partial);
  }
}
