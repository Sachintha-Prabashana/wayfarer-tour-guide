import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8069BF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-[#8069BF] text-white shadow-md shadow-[#8069BF]/20 hover:bg-[#6752A5] hover:shadow-lg hover:shadow-[#8069BF]/30 active:scale-[0.98]',
        secondary:
          'bg-[#7C7296] text-white shadow-sm hover:bg-[#635a7b] active:scale-[0.98]',
        accent:
          'bg-[#C9A74D] text-[#1F1B26] font-semibold shadow-md shadow-[#C9A74D]/25 hover:bg-[#b59540] active:scale-[0.98]',
        outline:
          'border border-[#8069BF]/30 bg-white/80 text-[#1F1B26] hover:bg-[#8069BF]/10 hover:border-[#8069BF] active:scale-[0.98]',
        glass:
          'glass-panel text-[#1F1B26] border border-white/40 shadow-sm hover:border-[#8069BF]/40 hover:bg-white/90 active:scale-[0.98]',
        ghost:
          'text-[#1F1B26] hover:bg-[#8069BF]/10 hover:text-[#8069BF] active:scale-[0.98]',
      },
      size: {
        sm: 'h-9 px-3 text-xs rounded-lg',
        md: 'h-11 px-5 text-sm rounded-xl',
        lg: 'h-13 px-7 text-base rounded-2xl font-semibold',
        icon: 'h-10 w-10 p-0 rounded-xl justify-center',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends HTMLMotionProps<'button'>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="animate-spin -ml-1 mr-1 h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span>Loading...</span>
          </span>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
