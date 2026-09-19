import { useState, useCallback } from 'react';

import { useRegisterMutation } from '../hooks/queries/useRegisterMutation';
import { validateInput } from '../utils/validator';
import { registerUserSchema } from '../validations/user.schema';
import type { RegisterUserInput } from '../types/user';

export const useUserController = (onSuccessCallback?: () => void) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const registerMutation = useRegisterMutation({ onSuccessCallback });

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const registerUser = async (formData: RegisterUserInput): Promise<boolean> => {
    clearErrors();

    // 1. Validate Input using validator utility and registerUserSchema
    const validation = validateInput(registerUserSchema, formData);

    if (!validation.success || !validation.data) {
      setErrors(validation.errors || {});
      return false;
    }

    try {
      // 2. Execute Backend API call via TanStack Query mutation
      await registerMutation.mutateAsync(validation.data);
      return true;
    } catch {
      return false;
    }
  };

  return {
    loading: registerMutation.isPending,
    isSuccess: registerMutation.isSuccess,
    errors,
    setErrors,
    clearErrors,
    registerUser,
    registerMutation,
  };
};

export default useUserController;
