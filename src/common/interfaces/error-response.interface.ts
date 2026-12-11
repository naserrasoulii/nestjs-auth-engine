export interface ErrorResponse {
  status: false;
  statusCode: number;
  messages: string[];
  timestamp: string;
  path: string;
}