import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import type { User, UserStatus } from '@generated/prisma/client';

import { normalizeEmail } from '@common/utils/normalization.util';

import { UsersRepository } from './repositories/users.repository';

import type { CreateUserInput } from './interfaces/create-user.interface';
import type { UpdateUserInput } from './interfaces/update-user.interface';
import type { TransactionClient } from '@infrastructure/database/types/transaction-client.type';

import {
  UserAlreadyExistsError,
  UserNotFoundError,
  EmailVerificationNotAllowedError,
} from './errors/users.errors';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  create(
    input: CreateUserInput,
    transaction?: TransactionClient,
  ): Promise<User> {
    return this.execute(() => this.usersRepository.create(input, transaction));
  }

  findById(id: string): Promise<User | null> {
    return this.usersRepository.findById(id);
  }

  findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(normalizeEmail(email));
  }

  async getById(id: string): Promise<User> {
    const user = await this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  existsByEmail(email: string): Promise<boolean> {
    return this.usersRepository.existsByEmail(normalizeEmail(email));
  }

  update(id: string, input: UpdateUserInput): Promise<User> {
    const data: UpdateUserInput = {};

    if (input.firstName !== undefined) {
      data.firstName = input.firstName;
    }

    if (input.lastName !== undefined) {
      data.lastName = input.lastName;
    }

    if (Object.keys(data).length === 0) {
      throw new BadRequestException('No fields provided for update');
    }

    return this.execute(() => this.usersRepository.update(id, data));
  }

  updateStatus(
    id: string,
    status: UserStatus,
    transaction?: TransactionClient,
  ): Promise<User> {
    return this.execute(() =>
      this.usersRepository.updateStatus(id, status, transaction),
    );
  }

  verifyEmail(id: string, transaction?: TransactionClient): Promise<User> {
    return this.execute(() =>
      this.usersRepository.verifyEmail(id, transaction),
    );
  }

  private async execute<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof UserAlreadyExistsError) {
        throw new ConflictException(error.message);
      }

      if (error instanceof UserNotFoundError) {
        throw new NotFoundException(error.message);
      }

      if (error instanceof EmailVerificationNotAllowedError) {
        throw new ConflictException(error.message);
      }

      throw error;
    }
  }
}
