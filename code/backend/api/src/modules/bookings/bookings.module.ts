import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';
import { BookingsRepository } from './bookings.repository.js';
import { ToursModule } from '../tours/tours.module.js';
import { VehicleTypesModule } from '../vehicle-types/vehicle-types.module.js';
import { VehiclesModule } from '../vehicles/vehicles.module.js';
import { DriversModule } from '../drivers/drivers.module.js';
import { GuidesModule } from '../guides/guides.module.js';

import { PricingModule } from '../pricing/pricing.module.js';

@Module({
  imports: [ToursModule, VehicleTypesModule, VehiclesModule, DriversModule, GuidesModule, PricingModule],
  controllers: [BookingsController],
  providers: [BookingsService, BookingsRepository],
  exports: [BookingsService, BookingsRepository],
})
export class BookingsModule {}
