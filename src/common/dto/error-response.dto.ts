import { ApiProperty } from '@nestjs/swagger';

import { BaseResponseDto } from './base-response.dto';

import type { ErrorResponse } from '../interfaces/error-response.interface';

export class ErrorResponseDto
  extends BaseResponseDto
  implements ErrorResponse
{
  @ApiProperty({
    type: Boolean,
    example: false,
  })
  status!: false;
}