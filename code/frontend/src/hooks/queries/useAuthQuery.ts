import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';

import { loginApi, registerUserApi, logoutApi } from '@/services/authService';
import { useAuthStore } from '@/stores/authStore';
import type { LoginInput, LoginResponse } from '@/types/auth';
import type { RegisterUserInput, RegisterUserResponse } from '@/types/user';
import type { ApiErrorResponse } from '@/types/types';

export const AUTH_KEYS = {
  all: ['auth'] as const,
  profile: () => [...AUTH_KEYS.all, 'profile'] as const,
};

// ─── Login Mutation ─────────────────────────────────────────────────────────────
interface UseLoginMutationOptions {
  onSuccessCallback?: (data: LoginResponse) => void;
}

export const useLoginMutation = ({ onSuccessCallback }: UseLoginMutationOptions = {}) => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation<LoginResponse, AxiosError<ApiErrorResponse>, LoginInput>({
    mutationFn: (data: LoginInput) => loginApi(data),
    onSuccess: (data: LoginResponse) => {
      setAuth(data);
      toast.success(`Welcome back, ${data.user.name || 'Traveler'}!`);
      onSuccessCallback?.(data);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const rawMessage = error.response?.data?.message;
      const message = Array.isArray(rawMessage)
        ? rawMessage.join(', ')
        : rawMessage || error.message || 'Invalid email or password. Please try again.';
      toast.error(message);
    },
  });
};

// ─── Register Mutation ──────────────────────────────────────────────────────────
interface UseRegisterMutationOptions {
  onSuccessCallback?: () => void;
}

export const useRegisterMutation = (options?: UseRegisterMutationOptions) => {
  return useMutation<RegisterUserResponse, AxiosError<ApiErrorResponse>, RegisterUserInput>({
    mutationFn: (data: RegisterUserInput) => registerUserApi(data),
    onSuccess: (data) => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      toast.success('Registration successful!', {
        description: data?.message || 'Welcome to Wayfarer Tour Platform.',
      });

      options?.onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const serverData = error.response?.data;
      const rawMessage = serverData?.message;
      const errorMessage = Array.isArray(rawMessage)
        ? rawMessage.join(', ')
        : rawMessage || error.message || 'Registration failed. Please try again.';

      toast.error('Registration Error', {
        description: errorMessage,
      });
    },
  });
};

// ─── Logout Mutation ───────────────────────────────────────────────────────────
export const useLogoutMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);
  const refreshToken = useAuthStore((state) => state.refreshToken);

  return useMutation({
    mutationFn: () => (refreshToken ? logoutApi(refreshToken) : Promise.resolve()),
    onSuccess: () => {
      logout();
      queryClient.clear();
      toast.success('Logged out successfully');
      onSuccessCallback?.();
    },
    onError: () => {
      // Clear local state even if backend logout fails
      logout();
      queryClient.clear();
      onSuccessCallback?.();
    },
  });
};
