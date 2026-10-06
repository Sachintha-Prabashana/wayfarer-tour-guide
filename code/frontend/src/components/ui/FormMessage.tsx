import * as React from 'react';
import { cn } from '@/utils/cn';

export interface FormMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {
  error?: string | null;
}

export const FormMessage = React.forwardRef<HTMLParagraphElement, FormMessageProps>(
  ({ className, error, children, id, ...props }, ref) => {
    const message = error || children;
    if (!message) return null;

    return (
      <p
        ref={ref}
        id={id}
        role="alert"
        className={cn(
          'text-xs text-rose-500 mt-1 font-medium flex items-center gap-1 animate-in fade-in-50 duration-150',
          className,
        )}
        {...props}
      >
        {message}
      </p>
    );
  },
);

FormMessage.displayName = 'FormMessage';
