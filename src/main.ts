import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';

import type { ConfigType } from '@nestjs/config';

import { AppModule } from './app.module';
import appConfig from './config/app.config';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get<ConfigType<typeof appConfig>>(
    appConfig.KEY,
  );

  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.enableShutdownHooks();

  if (config.environment === 'development') {
    setupSwagger(app);
  }

  await app.listen(config.port);
}

void bootstrap();