import { randomBytes } from 'node:crypto';

import { Injectable } from '@nestjs/common';
import type { OnModuleInit } from '@nestjs/common';

import * as argon2 from 'argon2';

@Injectable()
export class PasswordService implements OnModuleInit {
  private dummyPasswordHash!: string;

  async onModuleInit(): Promise<void> {
    const dummyPassword = randomBytes(32).toString('hex');

    this.dummyPasswordHash = await this.hash(dummyPassword);
  }

  hash(password: string): Promise<string> {
    return argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 1,
      hashLength: 32,
    });
  }

  verify(password: string, passwordHash: string): Promise<boolean> {
    return argon2.verify(passwordHash, password);
  }

  async verifyOrDummy(
    password: string,
    passwordHash: string | null,
  ): Promise<boolean> {
    const hash = passwordHash ?? this.dummyPasswordHash;

    const isValid = await this.verify(password, hash);

    return passwordHash !== null && isValid;
  }
}
