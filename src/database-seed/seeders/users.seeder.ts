import { Injectable } from '@nestjs/common';

import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';

import { UserStatus } from '@generated/prisma/client';

import { UsersService } from '@modules/users/users.service';
import { AccountsService } from '@modules/accounts/accounts.service';

import { CreateUserDto } from '@modules/users/dto/create-user.dto';

import { TransactionService } from '@infrastructure/database/services/transaction.service';

import { SEED_USERS, type SeedUser } from '../data/users.seed-data';

export interface SeedResult {
  created: number;
  skipped: number;
}

@Injectable()
export class UsersSeeder {
  constructor(
    private readonly usersService: UsersService,
    private readonly accountsService: AccountsService,
    private readonly transactionService: TransactionService,
  ) {}

  async run(password: string): Promise<SeedResult> {
    const result: SeedResult = {
      created: 0,
      skipped: 0,
    };

    for (const seedUser of SEED_USERS) {
      const dto = this.validateSeedUser(seedUser);

      const exists = await this.usersService.existsByEmail(dto.email);

      if (exists) {
        result.skipped++;

        console.log(`[UsersSeeder] Skipped: ${dto.email}`);

        continue;
      }

      const passwordHash = await this.accountsService.hashPassword(password);

      await this.transactionService.run(async (transaction) => {
        const user = await this.usersService.create(dto, transaction);

        await this.accountsService.createLocalAccountWithHash(
          user.id,
          passwordHash,
          transaction,
        );

        if (seedUser.emailVerified) {
          await this.usersService.verifyEmail(user.id, transaction);
        }

        const initialStatus = seedUser.emailVerified
          ? UserStatus.ACTIVE
          : UserStatus.PENDING_VERIFICATION;

        if (seedUser.status !== initialStatus) {
          await this.usersService.updateStatus(
            user.id,
            seedUser.status,
            transaction,
          );
        }
      });

      result.created++;

      console.log(`[UsersSeeder] Created: ${dto.email} (${seedUser.status})`);
    }

    return result;
  }

  private validateSeedUser(seedUser: SeedUser): CreateUserDto {
    const dto = plainToInstance(CreateUserDto, {
      email: seedUser.email,
      firstName: seedUser.firstName,
      lastName: seedUser.lastName,
    });

    const errors = validateSync(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      validationError: {
        target: false,
        value: false,
      },
    });

    if (errors.length > 0) {
      throw new Error('Invalid seed user data');
    }

    return dto;
  }
}
