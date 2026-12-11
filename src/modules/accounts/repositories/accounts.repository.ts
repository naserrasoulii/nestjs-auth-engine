import { Injectable } from '@nestjs/common';

import { AccountProvider } from '@generated/prisma/client';
import type { Prisma } from '@generated/prisma/client';

import { PrismaService } from '@infrastructure/database/prisma.service';
import { PrismaErrorCode } from '@infrastructure/database/enums/prisma-error-code.enum';
import { isPrismaError } from '@infrastructure/database/utils/prisma-error.util';

import type { AccountSummary } from '../interfaces/account-summary.interface';
import type { TransactionClient } from '@infrastructure/database/types/transaction-client.type';

import {
  AccountAlreadyExistsError,
  AccountUserNotFoundError,
} from '../errors/accounts.errors';

const accountSummarySelect = {
  id: true,
  userId: true,
  provider: true,
  providerAccountId: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.AccountSelect;

@Injectable()
export class AccountsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createLocalAccount(
    userId: string,
    passwordHash: string,
    transaction?: TransactionClient,
  ): Promise<AccountSummary> {
    const client = transaction ?? this.prisma;

    try {
      return await client.account.create({
        data: {
          userId,
          provider: AccountProvider.LOCAL,
          providerAccountId: userId,
          passwordHash,
        },
        select: accountSummarySelect,
      });
    } catch (error: unknown) {
      if (isPrismaError(error, PrismaErrorCode.UNIQUE_CONSTRAINT)) {
        throw new AccountAlreadyExistsError();
      }

      if (isPrismaError(error, PrismaErrorCode.FOREIGN_KEY_CONSTRAINT)) {
        throw new AccountUserNotFoundError();
      }

      throw error;
    }
  }

  findByUserId(userId: string): Promise<AccountSummary[]> {
    return this.prisma.account.findMany({
      where: { userId },
      select: accountSummarySelect,
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  findByProvider(
    provider: AccountProvider,
    providerAccountId: string,
  ): Promise<AccountSummary | null> {
    return this.prisma.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider,
          providerAccountId,
        },
      },
      select: accountSummarySelect,
    });
  }

  async findLocalPasswordHash(userId: string): Promise<string | null> {
    const account = await this.prisma.account.findUnique({
      where: {
        userId_provider: {
          userId,
          provider: AccountProvider.LOCAL,
        },
      },
      select: {
        passwordHash: true,
      },
    });

    return account?.passwordHash ?? null;
  }
}
