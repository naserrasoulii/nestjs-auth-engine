import {
  Injectable,
  Inject,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

import type { ConfigType } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../generated/prisma/client';
import databaseConfig from '../../config/database.config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(
    @Inject(databaseConfig.KEY)
    private readonly config: ConfigType<typeof databaseConfig>,
  ) {
    const adapter = new PrismaPg({
      connectionString: config.url,
    });

    super({ adapter });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();

    await this.$queryRaw`SELECT 1`;

    this.logger.log(
      `Connected to database: ${this.config.provider}`,
    );
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();

    this.logger.log('Database disconnected');
  }
}