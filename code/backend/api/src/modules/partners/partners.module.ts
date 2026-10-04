import { Module } from '@nestjs/common';
import { PartnersController } from './partners.controller.js';
import { PartnersService } from './partners.service.js';
import { PartnersRepository } from './partners.repository.js';

@Module({
  controllers: [PartnersController],
  providers: [PartnersService, PartnersRepository],
  exports: [PartnersService, PartnersRepository],
})
export class PartnersModule {}
