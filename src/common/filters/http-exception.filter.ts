import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

import type {
  ArgumentsHost,
  ExceptionFilter,
} from '@nestjs/common';

import { HttpAdapterHost } from '@nestjs/core';

import type { ErrorResponse } from '../interfaces/error-response.interface';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
  ) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const context = host.switchToHttp();

    const request = context.getRequest<unknown>();
    const response = context.getResponse<unknown>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const path = httpAdapter
      .getRequestUrl(request)
      .split('?')[0];

    const responseBody: ErrorResponse = {
      status: false,
      statusCode,
      messages: this.getErrorMessages(exception),
      timestamp: new Date().toISOString(),
      path,
    };

    if (statusCode >= 500) {
      this.logger.error(
        `Internal server error (${statusCode})`,
      );
    }

    if (httpAdapter.isHeadersSent(response)) {
      httpAdapter.end(response);
      return;
    }

    httpAdapter.reply(
      response,
      responseBody,
      statusCode,
    );
  }

  private getErrorMessages(exception: unknown): string[] {
    if (
      !(exception instanceof HttpException) ||
      exception.getStatus() >= 500
    ) {
      return ['Internal Server Error'];
    }

    const response = exception.getResponse();

    if (typeof response === 'string') {
      return [response];
    }

    if ('message' in response) {
      const message = response.message;

      if (typeof message === 'string') {
        return [message];
      }

      if (
        Array.isArray(message) &&
        message.every((item) => typeof item === 'string')
      ) {
        return message;
      }
    }

    return [exception.message];
  }
}