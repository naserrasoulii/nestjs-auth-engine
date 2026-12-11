import { ApiProperty } from '@nestjs/swagger';

import type { HttpStatus } from '@nestjs/common';

export class BaseResponseDto {
  @ApiProperty({
    type: 'integer',
    minimum: 100,
    maximum: 599,
  })
  statusCode!: HttpStatus;

  @ApiProperty({
    type: [String],
  })
  messages!: string[];

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-11T12:00:00.000Z',
  })
  timestamp!: string;

  @ApiProperty({
    example: '/api/v1',
  })
  path!: string;
}
