import { Module } from '@nestjs/common';

import { AppConfigModule } from '@config/config.module';
import { DatabaseModule } from '@infrastructure/database/database.module';

import { UsersModule } from '@modules/users/users.module';
import { AccountsModule } from '@modules/accounts/accounts.module';

import { UsersSeeder } from './seeders/users.seeder';

@Module({
  imports: [AppConfigModule, DatabaseModule, UsersModule, AccountsModule],
  providers: [UsersSeeder],
})
export class SeedModule {}
