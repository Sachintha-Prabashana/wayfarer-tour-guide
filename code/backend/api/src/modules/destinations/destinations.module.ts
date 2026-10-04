import { Module } from '@nestjs/common';
import { DestinationsController } from './destinations.controller.js';
import { DestinationsService } from './destinations.service.js';
import { DestinationsRepository } from './destinations.repository.js';

@Module({
  controllers: [DestinationsController],
  providers: [DestinationsService, DestinationsRepository],
  exports: [DestinationsService, DestinationsRepository],
})
export class DestinationsModule {}
