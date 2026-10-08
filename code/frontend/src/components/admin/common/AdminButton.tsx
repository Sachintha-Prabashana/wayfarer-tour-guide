import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AdminButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  isLoading?: boolean;
  to?: string;
}

export const AdminButton: React.FC<AdminButtonProps> = ({
  variant = 'primary',
  size = 'sm',
  icon,
  isLoading,
  to,
  className,
  children,
  disabled,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-1.5 font-bold transition-all duration-200 rounded-xl cursor-pointer select-none focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]';

  const sizeClasses = {
    sm: 'text-xs px-4 py-2',
    md: 'text-xs sm:text-sm px-5 py-2.5',
  };

  const variantClasses = {
    primary:
      'bg-[#1F1B26] hover:bg-black text-white shadow-xs',
    secondary:
      'bg-[#8069BF]/15 hover:bg-[#8069BF]/25 text-[#8069BF] border border-[#8069BF]/20',
    outline:
      'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-xs',
  };

  const combinedClasses = cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      <span>{children}</span>
    </>
  );

  if (to && !disabled && !isLoading) {
    return (
      <Link to={to} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  );
};
