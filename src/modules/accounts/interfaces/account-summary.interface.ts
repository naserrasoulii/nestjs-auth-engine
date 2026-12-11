import type { AccountProvider } from '@generated/prisma/client';

export interface AccountSummary {
  id: string;
  userId: string;
  provider: AccountProvider;
  providerAccountId: string;
  createdAt: Date;
  updatedAt: Date;
}
