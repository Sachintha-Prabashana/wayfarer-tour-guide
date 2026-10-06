import { Module } from '@nestjs/common';
import { GuidesController } from './guides.controller.js';
import { GuidesService } from './guides.service.js';
import { GuidesRepository } from './guides.repository.js';

@Module({
  controllers: [GuidesController],
  providers: [GuidesService, GuidesRepository],
  exports: [GuidesService, GuidesRepository],
})
export class GuidesModule {}
