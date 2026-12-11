import 'dotenv/config';

import { NestFactory } from '@nestjs/core';

import { SeedModule } from './seed.module';
import { UsersSeeder } from './seeders/users.seeder';

async function bootstrap(): Promise<void> {
  if (process.env.NODE_ENV !== 'development') {
    throw new Error('Database seeding is only allowed in development');
  }

  if (process.env.SEED_ENABLED !== 'true') {
    throw new Error('Database seeding is disabled');
  }

  const password = process.env.SEED_PASSWORD;

  if (
    !password ||
    password.trim().length === 0 ||
    password.length < 15 ||
    password.length > 128
  ) {
    throw new Error('SEED_PASSWORD must contain between 15 and 128 characters');
  }

  const app = await NestFactory.createApplicationContext(SeedModule, {
    logger: false,
    abortOnError: false,
  });

  try {
    console.log('[DatabaseSeed] Starting seeding...');

    const usersSeeder = app.get(UsersSeeder);

    const result = await usersSeeder.run(password);

    console.log(`[DatabaseSeed] Created: ${result.created}`);
    console.log(`[DatabaseSeed] Skipped: ${result.skipped}`);

    console.log('[DatabaseSeed] Completed successfully');
  } finally {
    await app.close();
  }
}

void bootstrap().catch(() => {
  console.error(
    '[DatabaseSeed] Failed. Check environment variables, database connection and seed configuration.',
  );

  process.exitCode = 1;
});
