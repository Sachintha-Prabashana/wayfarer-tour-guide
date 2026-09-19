import type { RegisterUserInput } from '../validations/user.schema';

/**
 * Response payload returned upon successful user registration.
 */
export interface RegisterUserResponse {
  message: string;
}

export type { RegisterUserInput };
