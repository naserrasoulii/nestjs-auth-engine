import {
  applyDecorators,
  HttpStatus,
} from '@nestjs/common';

import type { Type } from '@nestjs/common';

import {
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { SuccessResponseDto } from '../dto/success-response.dto';

export function ApiSuccessResponse(
  model: Type<unknown> | 'string' | 'number' | 'boolean',
  statusCode: HttpStatus = HttpStatus.OK,
) {
  const isPrimitive = typeof model === 'string';

  return applyDecorators(
    ApiExtraModels(
      SuccessResponseDto,
      ...(!isPrimitive ? [model] : []),
    ),

    ApiResponse({
      status: statusCode,
      description: 'Successful response',
      schema: {
        allOf: [
          {
            $ref: getSchemaPath(SuccessResponseDto),
          },
          {
            type: 'object',
            required: ['data'],
            properties: {
              data: isPrimitive
                ? { type: model }
                : { $ref: getSchemaPath(model) },
            },
          },
        ],
      },
    }),
  );
}