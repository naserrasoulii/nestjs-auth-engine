import { Module } from '@nestjs/common';

import { DatabaseModule } from '@infrastructure/database/database.module';

import { UsersRepository } from './repositories/users.repository';
import { UsersService } from './users.service';

@Module({
  imports: [DatabaseModule],

  providers: [UsersRepository, UsersService],

  exports: [UsersService],
})
export class UsersModule {}
