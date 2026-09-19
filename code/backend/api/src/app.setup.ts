import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import compression from 'compression';

import {
  AllExceptionsFilter,
  HttpExceptionFilter,
  PrismaClientExceptionFilter,
} from './common/filters/index.js';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { TimeoutInterceptor } from './common/interceptors/timeout.interceptor.js';
import { TransformInterceptor } from './common/interceptors/transform.interceptor.js';

/**
 * Industrial App Setup Helper
 * Configures all application pipelines, security middleware, global pipes, filters, and interceptors.
 */
export function setupApp(app: INestApplication): void {
  const configService = app.get(ConfigService);

  const apiPrefix = configService.get<string>('app.apiPrefix') || 'api/v1';
  const frontendUrl = configService.get<string>('app.frontendUrl') || '*';

  // ─── Global Prefix ─────────────────────────────────────────────────────
  app.setGlobalPrefix(apiPrefix);

  // ─── Security & Optimization ───────────────────────────────────────────
  app.use(helmet());
  app.use(compression());

  // ─── CORS ──────────────────────────────────────────────────────────────
  app.enableCors({
    origin: frontendUrl,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
    credentials: true,
  });

  // ─── Global Pipes ──────────────────────────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ─── Global Exception Filters ──────────────────────────────────────────
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new PrismaClientExceptionFilter(),
    new HttpExceptionFilter(),
  );

  // ─── Global Interceptors ───────────────────────────────────────────────
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TimeoutInterceptor(),
    new TransformInterceptor(),
  );
}
