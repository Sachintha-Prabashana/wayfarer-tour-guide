import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { appConfig } from './config/app.config.js';
import { databaseConfig } from './config/database.config.js';
import { authConfig } from './config/auth.config.js';
import { cloudinaryConfig } from './config/cloudinary.config.js';
import { validate } from './config/env.validation.js';
import { DatabaseModule } from './database/database.module.js';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, authConfig, cloudinaryConfig],
      validate,
      envFilePath: ['.env'],
    }),
    DatabaseModule,
    CloudinaryModule,
  ],
  exports: [DatabaseModule, CloudinaryModule],
})
export class CoreModule {}
