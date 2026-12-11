import { UserStatus } from '@generated/prisma/client';

import type { CreateUserInput } from '@modules/users/interfaces/create-user.interface';

const SEED_EMAIL_DOMAIN = 'naserrasouli.ir';

export interface SeedUser extends CreateUserInput {
  status: UserStatus;
  emailVerified: boolean;
}

export const SEED_USERS: readonly SeedUser[] = [
  {
    email: `active@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.ACTIVE,
    emailVerified: true,
  },
  {
    email: `pending@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.PENDING_VERIFICATION,
    emailVerified: false,
  },
  {
    email: `inactive@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.INACTIVE,
    emailVerified: true,
  },
  {
    email: `suspended@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.SUSPENDED,
    emailVerified: true,
  },
  {
    email: `banned@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.BANNED,
    emailVerified: true,
  },
  {
    email: `deletion@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.PENDING_DELETION,
    emailVerified: true,
  },
  {
    email: `deleted@${SEED_EMAIL_DOMAIN}`,
    firstName: 'Naser',
    lastName: 'Rasouli',
    status: UserStatus.DELETED,
    emailVerified: true,
  },
];
