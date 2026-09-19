import { useMutation } from '@tanstack/react-query';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { registerUserApi } from '../../services/authService';
import type { ApiErrorResponse } from '../../types/types';
import type { RegisterUserInput, RegisterUserResponse } from '../../types/user';

interface UseRegisterMutationOptions {
  onSuccessCallback?: () => void;
}

/**
 * Custom TanStack Query v5 mutation hook for user registration.
 */
export const useRegisterMutation = (options?: UseRegisterMutationOptions) => {
  return useMutation<
    RegisterUserResponse,
    AxiosError<ApiErrorResponse>,
    RegisterUserInput
  >({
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

      if (options?.onSuccessCallback) {
        options.onSuccessCallback();
      }
    },
    onError: (error) => {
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
