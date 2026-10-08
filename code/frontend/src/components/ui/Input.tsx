import * as React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border bg-[#F4F3F7] px-4 py-2 text-sm text-[#1F1B26] transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#79767D]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8069BF] focus-visible:bg-white disabled:cursor-not-allowed disabled:opacity-50',
          error
            ? 'border-rose-400 focus-visible:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400/25 bg-rose-50/30'
            : 'border-[#7C7296]/20',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';
