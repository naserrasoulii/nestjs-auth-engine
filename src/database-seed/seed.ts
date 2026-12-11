import 'dotenv/config';

import { NestFactory } from '@nestjs/core';
import { PASSWORD_POLICY } from '@common/constants/password-policy.constant';
import { isValidPassword } from '@common/utils/password-policy.util';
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

  if (!isValidPassword(password)) {
    throw new Error(
      `SEED_PASSWORD must contain between ` +
        `${PASSWORD_POLICY.MIN_LENGTH} and ` +
        `${PASSWORD_POLICY.MAX_LENGTH} characters ` +
        `and must not contain only whitespace`,
    );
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
