import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import type { AccountProvider } from '@generated/prisma/client';

import { AccountsRepository } from './repositories/accounts.repository';
import { PasswordService } from './services/password.service';

import type { AccountSummary } from './interfaces/account-summary.interface';
import type { CreateLocalAccountInput } from './interfaces/create-local-account.interface';

import {
  AccountAlreadyExistsError,
  AccountUserNotFoundError,
} from './errors/accounts.errors';

@Injectable()
export class AccountsService {
  constructor(
    private readonly accountsRepository: AccountsRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async createLocalAccount(
    input: CreateLocalAccountInput,
  ): Promise<AccountSummary> {
    const passwordHash = await this.passwordService.hash(input.password);

    return this.execute(() =>
      this.accountsRepository.createLocalAccount(input.userId, passwordHash),
    );
  }

  findByUserId(userId: string): Promise<AccountSummary[]> {
    return this.accountsRepository.findByUserId(userId);
  }

  findByProvider(
    provider: AccountProvider,
    providerAccountId: string,
  ): Promise<AccountSummary | null> {
    return this.accountsRepository.findByProvider(provider, providerAccountId);
  }

  async verifyPassword(userId: string, password: string): Promise<boolean> {
    const passwordHash =
      await this.accountsRepository.findLocalPasswordHash(userId);

    if (!passwordHash) {
      return false;
    }

    return this.passwordService.verify(password, passwordHash);
  }

  private async execute<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof AccountAlreadyExistsError) {
        throw new ConflictException(error.message);
      }

      if (error instanceof AccountUserNotFoundError) {
        throw new NotFoundException(error.message);
      }

      throw error;
    }
  }
}
