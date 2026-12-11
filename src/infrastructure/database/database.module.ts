import { Module } from '@nestjs/common';

import { PrismaService } from './prisma.service';
import { TransactionService } from './services/transaction.service';

@Module({
  providers: [PrismaService, TransactionService],

  exports: [PrismaService, TransactionService],
})
export class DatabaseModule {}
