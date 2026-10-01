import * as React from 'react';
import { cn } from '@/utils/cn';

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        'text-xs font-semibold uppercase tracking-wider text-[#1F1B26] select-none cursor-pointer',
        className,
      )}
      {...props}
    />
  ),
);
Label.displayName = 'Label';
