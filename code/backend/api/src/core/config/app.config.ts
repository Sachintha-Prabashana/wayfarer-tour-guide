import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV,
  port: parseInt(process.env.PORT!, 10),
  apiPrefix: process.env.API_PREFIX,
  frontendUrl: process.env.FRONTEND_URL,
  corsOrigin: process.env.CORS_ORIGIN || process.env.FRONTEND_URL,
  corsAllowedHeaders: process.env.CORS_ALLOWED_HEADERS,
}));
