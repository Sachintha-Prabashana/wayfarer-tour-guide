import { Module } from '@nestjs/common';

// Core
import { CoreModule } from './core/core.module.js';

// Feature Modules
import { AuthModule } from './modules/auth/auth.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [
    // Infrastructure
    CoreModule,

    // Feature modules
    AuthModule,
    UsersModule,

    // Health
    HealthModule,
  ],
  providers: [],
})
export class AppModule {}
