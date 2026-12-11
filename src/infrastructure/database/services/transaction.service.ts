import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma.service';

import type { TransactionClient } from '../types/transaction-client.type';

@Injectable()
export class TransactionService {
  constructor(private readonly prisma: PrismaService) {}

  run<T>(
    operation: (transaction: TransactionClient) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(operation, {
      maxWait: 5000,
      timeout: 10000,
    });
  }
}
