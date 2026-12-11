import { Injectable } from '@nestjs/common';

import { HealthCheckService, HealthIndicatorService } from '@nestjs/terminus';

import { defer, firstValueFrom, timeout } from 'rxjs';

import { PrismaService } from '@infrastructure/database/prisma.service';

import type { HealthStatusDto } from './dto/health-status.dto';

@Injectable()
export class HealthService {
  constructor(
    private readonly health: HealthCheckService,
    private readonly indicator: HealthIndicatorService,
    private readonly prisma: PrismaService,
  ) {}

  async checkLiveness(): Promise<HealthStatusDto> {
    await this.health.check([]);

    return {
      application: 'up',
    };
  }

  async checkReadiness(): Promise<HealthStatusDto> {
    await this.health.check([() => this.checkDatabase()]);

    return {
      application: 'up',
      database: 'up',
    };
  }

  private async checkDatabase() {
    const indicator = this.indicator.check('database');

    try {
      await firstValueFrom(
        defer(() => this.prisma.$queryRaw`SELECT 1`).pipe(timeout(3000)),
      );

      return indicator.up();
    } catch {
      return indicator.down();
    }
  }
}
