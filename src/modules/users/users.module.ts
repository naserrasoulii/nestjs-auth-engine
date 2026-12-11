import { Module } from '@nestjs/common';

import { DatabaseModule } from '@infrastructure/database/database.module';

import { UsersRepository } from './repositories/users.repository';

@Module({
  imports: [DatabaseModule],
  providers: [UsersRepository],
})
export class UsersModule {}
