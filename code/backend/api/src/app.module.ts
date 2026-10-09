import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

// Core
import { CoreModule } from './core/core.module.js';

// Feature Modules
import { AuthModule } from './modules/auth/auth.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { DestinationsModule } from './modules/destinations/destinations.module.js';
import { VehicleTypesModule } from './modules/vehicle-types/vehicle-types.module.js';
import { ToursModule } from './modules/tours/tours.module.js';
import { PartnersModule } from './modules/partners/partners.module.js';
import { DriversModule } from './modules/drivers/drivers.module.js';
import { GuidesModule } from './modules/guides/guides.module.js';
import { VehiclesModule } from './modules/vehicles/vehicles.module.js';
import { BookingsModule } from './modules/bookings/bookings.module.js';
import { VehicleRequestsModule } from './modules/vehicle-requests/vehicle-requests.module.js';
import { ReviewsModule } from './modules/reviews/reviews.module.js';
import { AnalyticsModule } from './modules/analytics/analytics.module.js';
import { SettingsModule } from './modules/settings/settings.module.js';
import { PricingModule } from './modules/pricing/pricing.module.js';
import { HealthModule } from './health/health.module.js';

// Guards
import { JwtAuthGuard, RolesGuard } from './common/guards/index.js';

@Module({
  imports: [
    // Infrastructure
    CoreModule,

    // Feature modules
    AuthModule,
    UsersModule,
    DestinationsModule,
    VehicleTypesModule,
    ToursModule,
    PartnersModule,
    DriversModule,
    GuidesModule,
    VehiclesModule,
    BookingsModule,
    PricingModule,
    VehicleRequestsModule,
    ReviewsModule,
    AnalyticsModule,
    SettingsModule,

    // Health
    HealthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
