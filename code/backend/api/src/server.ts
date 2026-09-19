import { NestFactory } from '@nestjs/core';
import { INestApplication } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';

/**
 * Industrial Application Factory
 * Instantiates the NestJS application container and applies setup configurations.
 */
export async function createApplication(): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  setupApp(app);

  return app;
}
