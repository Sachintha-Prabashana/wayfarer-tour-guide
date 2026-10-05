import { api } from './apiClient';
import type { ApiResponse } from '../types/types';
import type { RegisterUserInput, RegisterUserResponse } from '../types/user';
import type { LoginInput, LoginResponse } from '../types/auth';

/**
 * Executes a POST request to /users/register via Axios instance.
 */
export const registerUserApi = async (data: RegisterUserInput): Promise<RegisterUserResponse> => {
  const response = await api.post<ApiResponse<RegisterUserResponse>>('/users/register', data);
  return response.data.data;
};

/**
 * Authenticates user credentials with /auth/login.
 */
export const loginApi = async (data: LoginInput): Promise<LoginResponse> => {
  const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', data);
  return response.data.data;
};

/**
 * Refreshes access token with /auth/refresh.
 */
export const refreshTokenApi = async (refreshToken: string): Promise<LoginResponse> => {
  const response = await api.post<ApiResponse<LoginResponse>>('/auth/refresh', { refreshToken });
  return response.data.data;
};

/**
 * Invalidates refresh token session with /auth/logout.
 */
export const logoutApi = async (refreshToken: string): Promise<void> => {
  await api.post('/auth/logout', { refreshToken });
};
