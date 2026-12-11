import * as Joi from 'joi';

import { DatabaseProvider } from './enums/database-provider.enum';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  APP_NAME: Joi.string().default('nestjs-auth-engine'),

  APP_PORT: Joi.number().integer().min(1).max(65535).default(3000),

  DATABASE_PROVIDER: Joi.string()
    .valid(...Object.values(DatabaseProvider))
    .default(DatabaseProvider.POSTGRES),

  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql', 'postgres'] })
    .required(),

  JWT_ACCESS_SECRET: Joi.string().hex().length(64).required(),

  JWT_ACCESS_EXPIRES_IN: Joi.number().integer().min(60).max(3600).default(900),

  JWT_ISSUER: Joi.string().trim().min(1).max(100).default('nestjs-auth-engine'),

  JWT_AUDIENCE: Joi.string().trim().min(1).max(100).default('nestjs-auth-api'),
});
