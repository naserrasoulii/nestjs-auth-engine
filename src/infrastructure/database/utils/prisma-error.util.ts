import { Prisma } from '@generated/prisma/client';

import type { PrismaErrorCode } from '../enums/prisma-error-code.enum';

export function isPrismaError(
  error: unknown,
  ...codes: PrismaErrorCode[]
): error is Prisma.PrismaClientKnownRequestError {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
    return false;
  }

  return (
    codes.length === 0 || codes.some((code) => error.code === String(code))
  );
}
