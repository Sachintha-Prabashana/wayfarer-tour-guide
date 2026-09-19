import { api } from './apiClient';
import type { ApiResponse } from '../types/types';
import type { RegisterUserInput, RegisterUserResponse } from '../types/user';

/**
 * Executes a POST request to /users/register via the configured Axios instance.
 */
export const registerUserApi = async (
  data: RegisterUserInput
): Promise<RegisterUserResponse> => {
  const response = await api.post<ApiResponse<RegisterUserResponse>>(
    '/users/register',
    data
  );
  return response.data.data;
};
