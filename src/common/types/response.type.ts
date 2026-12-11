import type { ApiResponse } from '../interfaces/api-response.interface';
import type { ErrorResponse } from '../interfaces/error-response.interface';

export type Response<T> = ApiResponse<T> | ErrorResponse;
