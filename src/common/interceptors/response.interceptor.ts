import {
  Injectable,
  HttpStatus,
  StreamableFile,
} from '@nestjs/common';

import type {
  CallHandler,
  ExecutionContext,
  NestInterceptor,
} from '@nestjs/common';

import { Reflector, HttpAdapterHost } from '@nestjs/core';

import { map } from 'rxjs';
import type { Observable } from 'rxjs';

import type { ApiResponse } from '../interfaces/api-response.interface';

import { RESPONSE_MESSAGES_KEY } from '../decorators/response-messages.decorator';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const { httpAdapter } = this.httpAdapterHost;
    const http = context.switchToHttp();

    const request = http.getRequest<unknown>();

    const response = http.getResponse<{
      statusCode: number;
    }>();

    const messages =
      this.reflector.getAllAndOverride<string[]>(
        RESPONSE_MESSAGES_KEY,
        [
          context.getHandler(),
          context.getClass(),
        ],
      ) ?? ['Request completed successfully'];

    return next.handle().pipe(
      map((data: unknown) => {
        const statusCode = response.statusCode;

        if (
          statusCode === HttpStatus.NO_CONTENT ||
          statusCode === HttpStatus.RESET_CONTENT ||
          (statusCode >= 300 && statusCode < 400) ||
          data instanceof StreamableFile
        ) {
          return data;
        }

        const responseBody: ApiResponse<unknown> = {
          status: true,
          statusCode,
          messages,
          data: data ?? null,
          timestamp: new Date().toISOString(),
          path: httpAdapter
            .getRequestUrl(request)
            .split('?')[0],
        };

        return responseBody;
      }),
    );
  }
}