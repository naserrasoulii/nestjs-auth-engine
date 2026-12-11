import type { BaseResponse } from './base-response.interface';

export interface ErrorResponse extends BaseResponse {
  status: false;
}
