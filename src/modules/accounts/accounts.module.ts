import { Module } from '@nestjs/common';

import { DatabaseModule } from '@infrastructure/database/database.module';

import { AccountsRepository } from './repositories/accounts.repository';
import { PasswordService } from './services/password.service';
import { AccountsService } from './accounts.service';

@Module({
  imports: [DatabaseModule],

  providers: [AccountsRepository, PasswordService, AccountsService],

  exports: [AccountsService],
})
export class AccountsModule {}
