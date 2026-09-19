import { z } from 'zod';

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: Record<string, string>;
}

/**
 * Generic Validation Utility Function
 * Accepts a Zod schema and data object, returning structured result and field-level error messages.
 */
export function validateInput<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const fieldName = issue.path.join('.') || 'general';
    if (!errors[fieldName]) {
      errors[fieldName] = issue.message;
    }
  });

  return {
    success: false,
    errors,
  };
}
