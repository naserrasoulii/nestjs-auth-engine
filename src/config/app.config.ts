import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  name: process.env.APP_NAME ?? 'nestjs-auth-engine',
  port: Number(process.env.APP_PORT ?? 3000),
  environment: process.env.NODE_ENV ?? 'development',
}));
