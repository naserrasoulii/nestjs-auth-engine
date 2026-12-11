import { registerAs } from '@nestjs/config';

export const authConfig = registerAs('auth', () => {
  const accessSecret = process.env.JWT_ACCESS_SECRET;

  if (!accessSecret) {
    throw new Error('JWT_ACCESS_SECRET is required');
  }

  return {
    accessSecret,

    accessExpiresIn: Number(process.env.JWT_ACCESS_EXPIRES_IN ?? 900),

    issuer: process.env.JWT_ISSUER ?? 'nestjs-auth-engine',

    audience: process.env.JWT_AUDIENCE ?? 'nestjs-auth-api',

    algorithm: 'HS256' as const,
  };
});
