import { Module } from '@nestjs/common';

import { DatabaseModule } from '@infrastructure/database/database.module';

import { UsersModule } from '@modules/users/users.module';
import { AccountsModule } from '@modules/accounts/accounts.module';

@Module({
  imports: [DatabaseModule, UsersModule, AccountsModule],
})
export class AuthModule {}
