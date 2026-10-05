import { IsEnum, IsNotEmpty } from 'class-validator';

export enum PartnerResponseAction {
  ACCEPT = 'ACCEPT',
  DECLINE = 'DECLINE',
}

export class RespondVehicleRequestDto {
  @IsNotEmpty({ message: 'action is required' })
  @IsEnum(PartnerResponseAction, {
    message: 'action must be either ACCEPT or DECLINE',
  })
  action!: PartnerResponseAction;
}
