/**
 * Generic API success response structure returned by NestJS TransformInterceptor.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

/**
 * Standard HTTP error response structure returned by NestJS HttpExceptionFilter.
 */
export interface ApiErrorResponse {
  success: boolean;
  statusCode: number;
  message: string | string[];
  path?: string;
  timestamp?: string;
}
