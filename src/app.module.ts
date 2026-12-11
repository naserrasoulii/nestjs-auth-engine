import { Module } from '@nestjs/common';

import { APP_PIPE, APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';

import { AppConfigModule } from '@config/config.module';
import { DatabaseModule } from '@infrastructure/database/database.module';

import { AppValidationPipe } from '@common/pipes/validation.pipe';
import { HttpExceptionFilter } from '@common/filters/http-exception.filter';
import { ResponseInterceptor } from '@common/interceptors/response.interceptor';

import { HealthModule } from '@modules/health/health.module';
import { UsersModule } from '@modules/users/users.module';
import { AccountsModule } from '@modules/accounts/accounts.module';
import { AuthModule } from '@modules/auth/auth.module';

@Module({
  imports: [
    AppConfigModule,
    DatabaseModule,
    HealthModule,
    UsersModule,
    AccountsModule,
    AuthModule,
  ],

  providers: [
    {
      provide: APP_PIPE,
      useClass: AppValidationPipe,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppModule {}
