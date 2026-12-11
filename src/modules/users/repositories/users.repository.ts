import { Injectable } from '@nestjs/common';

import type { Prisma, User } from '@generated/prisma/client';
import { UserStatus } from '@generated/prisma/client';

import { PrismaService } from '@infrastructure/database/prisma.service';
import { PrismaErrorCode } from '@infrastructure/database/enums/prisma-error-code.enum';
import { isPrismaError } from '@infrastructure/database/utils/prisma-error.util';
import type { TransactionClient } from '@infrastructure/database/types/transaction-client.type';

import type { CreateUserInput } from '../interfaces/create-user.interface';
import type { UpdateUserInput } from '../interfaces/update-user.interface';

import {
  UserAlreadyExistsError,
  UserNotFoundError,
  EmailVerificationNotAllowedError,
} from '../errors/users.errors';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    input: CreateUserInput,
    transaction?: TransactionClient,
  ): Promise<User> {
    const client = transaction ?? this.prisma;

    try {
      return await client.user.create({
        data: {
          email: input.email,
          firstName: input.firstName,
          lastName: input.lastName,
        },
      });
    } catch (error: unknown) {
      if (isPrismaError(error, PrismaErrorCode.UNIQUE_CONSTRAINT)) {
        throw new UserAlreadyExistsError();
      }

      throw error;
    }
  }

  findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async existsByEmail(email: string): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    return user !== null;
  }

  update(id: string, input: UpdateUserInput): Promise<User> {
    return this.updateUser(id, input);
  }

  updateStatus(
    id: string,
    status: UserStatus,
    transaction?: TransactionClient,
  ): Promise<User> {
    return this.updateUser(id, { status }, transaction);
  }

  async verifyEmail(
    id: string,
    transaction?: TransactionClient,
  ): Promise<User> {
    const client = transaction ?? this.prisma;

    try {
      return await client.user.update({
        where: {
          id,
          status: {
            in: [UserStatus.PENDING_VERIFICATION, UserStatus.ACTIVE],
          },
          emailVerifiedAt: null,
        },
        data: {
          emailVerifiedAt: new Date(),
          status: UserStatus.ACTIVE,
        },
      });
    } catch (error: unknown) {
      if (isPrismaError(error, PrismaErrorCode.RECORD_NOT_FOUND)) {
        const user = await client.user.findUnique({
          where: { id },
        });

        if (!user) {
          throw new UserNotFoundError();
        }

        if (user.emailVerifiedAt !== null) {
          return user;
        }

        throw new EmailVerificationNotAllowedError();
      }

      throw error;
    }
  }

  private async updateUser(
    id: string,
    data: Prisma.UserUpdateInput,
    transaction?: TransactionClient,
  ): Promise<User> {
    const client = transaction ?? this.prisma;

    try {
      return await client.user.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      if (isPrismaError(error, PrismaErrorCode.RECORD_NOT_FOUND)) {
        throw new UserNotFoundError();
      }

      throw error;
    }
  }
}
