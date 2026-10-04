import { Module } from '@nestjs/common';
import { VehicleTypesController } from './vehicle-types.controller.js';
import { VehicleTypesService } from './vehicle-types.service.js';
import { VehicleTypesRepository } from './vehicle-types.repository.js';
import { CloudinaryModule } from '../../core/cloudinary/cloudinary.module.js';

@Module({
  imports: [CloudinaryModule],
  controllers: [VehicleTypesController],
  providers: [VehicleTypesService, VehicleTypesRepository],
  exports: [VehicleTypesService, VehicleTypesRepository],
})
export class VehicleTypesModule {}
