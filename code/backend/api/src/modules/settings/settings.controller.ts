import { Controller, Get, Put, Body } from '@nestjs/common';
import { SettingsService } from './settings.service.js';
import { Public, Roles, CurrentUser } from '../../common/decorators/index.js';
import { Role } from '../../common/enums/index.js';
import { AgencyProfileDto, BookingPoliciesDto, DispatchRulesDto } from './dto/settings.dto.js';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Public()
  @Get('public')
  async getPublic() {
    return this.settingsService.getPublicSettings();
  }

  @Roles(Role.ADMIN)
  @Get('all')
  async getAll() {
    return this.settingsService.getAllSettings();
  }

  @Roles(Role.ADMIN)
  @Put('agency-profile')
  async updateAgencyProfile(@Body() dto: AgencyProfileDto, @CurrentUser('id') userId: number) {
    return this.settingsService.updateSetting('agency_profile', 'general', dto, userId);
  }

  @Roles(Role.ADMIN)
  @Put('booking-policies')
  async updateBookingPolicies(@Body() dto: BookingPoliciesDto, @CurrentUser('id') userId: number) {
    return this.settingsService.updateSetting('booking_policies', 'operations', dto, userId);
  }

  @Roles(Role.ADMIN)
  @Put('dispatch-rules')
  async updateDispatchRules(@Body() dto: DispatchRulesDto, @CurrentUser('id') userId: number) {
    return this.settingsService.updateSetting('dispatch_rules', 'operations', dto, userId);
  }
}
