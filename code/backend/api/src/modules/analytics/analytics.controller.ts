import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service.js';
import { Roles } from '../../common/decorators/index.js';

@Roles('ADMIN')
@Controller('admin/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  async getCurrentMonthDashboard() {
    return this.analyticsService.getCurrentMonthDashboard();
  }
}
