import { Injectable } from '@nestjs/common';

import { UsersService } from '@modules/users/users.service';
import { AccountsService } from '@modules/accounts/accounts.service';

import { TransactionService } from '@infrastructure/database/services/transaction.service';

import type { RegisterDto } from './dto/register.dto';
import type { RegisterResponseDto } from './dto/register-response.dto';

import { toAuthUserDto } from './mappers/auth-user.mapper';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly accountsService: AccountsService,
    private readonly transactionService: TransactionService,
  ) {}

  async register(dto: RegisterDto): Promise<RegisterResponseDto> {
    const passwordHash = await this.accountsService.hashPassword(dto.password);

    const user = await this.transactionService.run(async (transaction) => {
      const createdUser = await this.usersService.create(
        {
          email: dto.email,
          firstName: dto.firstName,
          lastName: dto.lastName,
        },
        transaction,
      );

      await this.accountsService.createLocalAccountWithHash(
        createdUser.id,
        passwordHash,
        transaction,
      );

      return createdUser;
    });

    return {
      user: toAuthUserDto(user),
    };
  }
}
