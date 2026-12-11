import { Injectable, UnauthorizedException } from '@nestjs/common';

import { UsersService } from '@modules/users/users.service';
import { AccountsService } from '@modules/accounts/accounts.service';

import { TransactionService } from '@infrastructure/database/services/transaction.service';

import { TokenService } from './services/token.service';

import type { RegisterDto } from './dto/register.dto';
import type { RegisterResponseDto } from './dto/register-response.dto';

import type { LoginDto } from './dto/login.dto';
import type { LoginResponseDto } from './dto/login-response.dto';

import { toAuthUserDto } from './mappers/auth-user.mapper';
import { canAuthenticate } from './policies/auth-access.policy';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly accountsService: AccountsService,
    private readonly transactionService: TransactionService,
    private readonly tokenService: TokenService,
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

  async login(dto: LoginDto): Promise<LoginResponseDto> {
    const user = await this.usersService.findByEmail(dto.email);

    const isPasswordValid = await this.accountsService.verifyPassword(
      user?.id ?? null,
      dto.password,
    );

    if (!user || !isPasswordValid || !canAuthenticate(user)) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const tokens = await this.tokenService.generateAccessToken(user.id);

    return {
      ...tokens,
      user: toAuthUserDto(user),
    };
  }
}
