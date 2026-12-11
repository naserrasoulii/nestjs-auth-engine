import { Injectable, ValidationPipe } from '@nestjs/common';

@Injectable()
export class AppValidationPipe extends ValidationPipe {
  constructor() {
    super({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      stopAtFirstError: false,

      transformOptions: {
        enableImplicitConversion: false,
      },

      validationError: {
        target: false,
        value: false,
      },
    });
  }
}
