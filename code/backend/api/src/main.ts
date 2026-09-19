import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createApplication } from './server.js';

/**
 * Process Entrypoint
 * Bootstraps the HTTP server listener and logs startup information.
 */
async function bootstrap() {
  const app = await createApplication();
  const configService = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  const port = configService.get<number>('app.port') || 5000;
  const apiPrefix = configService.get<string>('app.apiPrefix') || 'api/v1';

  await app.listen(port);

  logger.log(`🚀 Application running on: http://localhost:${port}/${apiPrefix}`);
  logger.log(`❤️  Health check: http://localhost:${port}/${apiPrefix}/health`);
}

bootstrap();
