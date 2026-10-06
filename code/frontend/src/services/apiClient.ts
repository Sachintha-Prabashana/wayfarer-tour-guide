import axios from 'axios';
import { env } from '../config/env';
import { TOKEN_KEYS } from '../config/constants';
import { useAuthStore } from '../stores/authStore';

// Base API URL
const BASE_URL = env?.VITE_APP_API_BASE_URL || 'http://localhost:3000/api/v1';

// Industrial Axios instance configuration
export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Device-Type': 'Web',
  },
});

// Request interceptor (attaches access token to requests)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response interceptor (handles API errors and automatic token refresh)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 403 Account Suspension / Block
    if (error.response?.status === 403) {
      const errMessage =
        String(error.response?.data?.message || '').toLowerCase() +
        String(JSON.stringify(error.response?.data || '')).toLowerCase();

      if (
        errMessage.includes('suspended') ||
        errMessage.includes('blocked') ||
        errMessage.includes('is_approved') ||
        errMessage.includes('approval')
      ) {
        localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
        window.location.href = '/?error=account_blocked';
        return Promise.reject(error);
      }
    }

    // Handle 401 Unauthorized token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const skipUrls = [
        '/auth/login',
        '/users/register',
        '/auth/refresh',
        '/auth/forgot-password',
        '/auth/reset-password',
      ];

      const shouldSkip = skipUrls.some((url) => originalRequest.url?.includes(url));

      if (shouldSkip) {
        return Promise.reject(error);
      }

      try {
        const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const res = await axios.post(`${BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const newAccessToken = res.data?.data?.accessToken;
        const newRefreshToken = res.data?.data?.refreshToken;

        if (!newAccessToken) {
          throw new Error('No access token returned by refresh');
        }

        localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, newAccessToken);
        if (newRefreshToken) {
          localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, newRefreshToken);
        }

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
      useAuthStore.getState().logout();
    }

    return Promise.reject(error);
  },
);

export default api;
