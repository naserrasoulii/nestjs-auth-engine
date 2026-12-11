import type { BaseResponse } from './base-response.interface';

export interface ApiResponse<T> extends BaseResponse {
  status: true;
  data: T | null;
}
