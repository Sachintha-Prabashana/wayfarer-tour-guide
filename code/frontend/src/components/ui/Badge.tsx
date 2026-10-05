import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        primary: 'bg-[#8069BF]/15 text-[#8069BF] border border-[#8069BF]/30',
        secondary: 'bg-[#7C7296]/15 text-[#7C7296] border border-[#7C7296]/30',
        accent: 'bg-[#C9A74D]/20 text-[#856515] border border-[#C9A74D]/40',
        success: 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/30',
        warning: 'bg-amber-500/15 text-amber-700 border border-amber-500/30',
        info: 'bg-sky-500/15 text-sky-700 border border-sky-500/30',
        dark: 'bg-[#1F1B26] text-white border border-[#1F1B26]',
        glass: 'glass-panel text-[#1F1B26] border border-white/50 shadow-xs',
        outline: 'text-[#1F1B26] border border-slate-200 bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
