import { Module } from '@nestjs/common';
import { VehiclesController } from './vehicles.controller.js';
import { VehiclesService } from './vehicles.service.js';
import { VehiclesRepository } from './vehicles.repository.js';
import { VehicleTypesModule } from '../vehicle-types/vehicle-types.module.js';
import { PartnersModule } from '../partners/partners.module.js';
import { CloudinaryModule } from '../../core/cloudinary/cloudinary.module.js';

@Module({
  imports: [VehicleTypesModule, PartnersModule, CloudinaryModule],
  controllers: [VehiclesController],
  providers: [VehiclesService, VehiclesRepository],
  exports: [VehiclesService, VehiclesRepository],
})
export class VehiclesModule {}
