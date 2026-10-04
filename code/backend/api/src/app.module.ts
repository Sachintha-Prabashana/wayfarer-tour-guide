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
