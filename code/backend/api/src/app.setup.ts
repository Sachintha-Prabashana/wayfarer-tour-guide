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
  const corsOriginRaw =
    configService.get<string>('app.corsOrigin') ||
    configService.get<string>('app.frontendUrl') ||
    'http://localhost:5173';

  const corsOrigins =
    corsOriginRaw === '*'
      ? '*'
      : corsOriginRaw.split(',').map((origin) => origin.trim().replace(/\/$/, ''));

  const defaultAllowedHeaders = [
    'Content-Type',
    'Authorization',
    'X-Request-Id',
    'X-Device-Type',
    'X-Requested-With',
    'Accept',
    'Origin',
    'X-Client-Version',
    'X-Api-Key',
  ];

  const customAllowedHeaders = configService.get<string>('app.corsAllowedHeaders');
  const allowedHeaders = customAllowedHeaders
    ? customAllowedHeaders.split(',').map((h) => h.trim())
    : defaultAllowedHeaders;

  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders,
    exposedHeaders: ['X-Request-Id', 'Content-Disposition'],
    credentials: true,
    maxAge: 86400,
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
