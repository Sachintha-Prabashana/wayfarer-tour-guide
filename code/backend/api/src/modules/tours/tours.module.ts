import { Module } from '@nestjs/common';
import { ToursController } from './tours.controller.js';
import { ToursService } from './tours.service.js';
import { ToursRepository } from './tours.repository.js';
import { DestinationsModule } from '../destinations/destinations.module.js';
import { CloudinaryModule } from '../../core/cloudinary/cloudinary.module.js';

@Module({
  imports: [DestinationsModule, CloudinaryModule],
  controllers: [ToursController],
  providers: [ToursService, ToursRepository],
  exports: [ToursService, ToursRepository],
})
export class ToursModule {}
