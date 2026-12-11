import { UserStatus } from '@generated/prisma/client';
import type { User } from '@generated/prisma/client';

export function canAuthenticate(
  user: Pick<User, 'status' | 'emailVerifiedAt'>,
): boolean {
  return user.status === UserStatus.ACTIVE && user.emailVerifiedAt !== null;
}
