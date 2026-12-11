import { Module } from '@nestjs/common';

import type { ConfigType } from '@nestjs/config';

import { JwtModule } from '@nestjs/jwt';
import type { JwtModuleOptions } from '@nestjs/jwt';

import { PassportModule } from '@nestjs/passport';

import { authConfig } from '@config/auth.config';

import { DatabaseModule } from '@infrastructure/database/database.module';

import { UsersModule } from '@modules/users/users.module';
import { AccountsModule } from '@modules/accounts/accounts.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { TokenService } from './services/token.service';

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    AccountsModule,

    PassportModule.register({
      defaultStrategy: 'jwt',
      session: false,
    }),

    JwtModule.registerAsync({
      inject: [authConfig.KEY],

      useFactory: (
        config: ConfigType<typeof authConfig>,
      ): JwtModuleOptions => ({
        secret: config.accessSecret,

        signOptions: {
          algorithm: config.algorithm,
          expiresIn: config.accessExpiresIn,
          issuer: config.issuer,
          audience: config.audience,
        },

        verifyOptions: {
          algorithms: [config.algorithm],
          issuer: config.issuer,
          audience: config.audience,
          ignoreExpiration: false,
        },
      }),
    }),
  ],

  controllers: [AuthController],

  providers: [AuthService, TokenService],
})
export class AuthModule {}
