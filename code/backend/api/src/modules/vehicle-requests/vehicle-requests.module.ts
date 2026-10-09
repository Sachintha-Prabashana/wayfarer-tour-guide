import { Module } from '@nestjs/common';
import { VehicleRequestsController } from './vehicle-requests.controller.js';
import { VehicleRequestsService } from './vehicle-requests.service.js';
import { VehicleRequestsRepository } from './vehicle-requests.repository.js';

import { SettingsModule } from '../settings/settings.module.js';

@Module({
  imports: [SettingsModule],
  controllers: [VehicleRequestsController],
  providers: [VehicleRequestsService, VehicleRequestsRepository],
  exports: [VehicleRequestsService, VehicleRequestsRepository],
})
export class VehicleRequestsModule {}
