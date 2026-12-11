import { Injectable } from '@nestjs/common';

import { Prisma } from '@generated/prisma/client';

import type { User, UserStatus } from '@generated/prisma/client';

import { PrismaService } from '@infrastructure/database/prisma.service';

import type { CreateUserInput } from '../interfaces/create-user.interface';
import type { UpdateUserInput } from '../interfaces/update-user-interface';

import {
  UserAlreadyExistsError,
  UserNotFoundError,
} from '../errors/users.errors';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateUserInput): Promise<User> {
    try {
      return await this.prisma.user.create({
        data: {
          email: this.normalizeEmail(input.email),
          firstName: input.firstName.trim(),
          lastName: input.lastName.trim(),
        },
      });
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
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
      where: {
        email: this.normalizeEmail(email),
      },
    });
  }

  async existsByEmail(email: string): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: this.normalizeEmail(email),
      },
      select: {
        id: true,
      },
    });

    return user !== null;
  }

  update(id: string, input: UpdateUserInput): Promise<User> {
    return this.updateUser(id, input);
  }

  updateStatus(id: string, status: UserStatus): Promise<User> {
    return this.updateUser(id, { status });
  }

  verifyEmail(id: string): Promise<User> {
    return this.updateUser(id, {
      emailVerifiedAt: new Date(),
    });
  }

  private async updateUser(
    id: string,
    data: Prisma.UserUpdateInput,
  ): Promise<User> {
    try {
      return await this.prisma.user.update({
        where: { id },
        data,
      });
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new UserNotFoundError();
      }

      throw error;
    }
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }
}
