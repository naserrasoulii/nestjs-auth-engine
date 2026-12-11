import type { HttpStatus } from '@nestjs/common';

export interface BaseResponse {
  status: boolean;
  statusCode: HttpStatus;
  messages: string[];
  timestamp: string;
  path: string;
}
