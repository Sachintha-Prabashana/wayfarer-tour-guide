import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

export type AdminSummaryColorVariant =
  | 'purple'
  | 'gold'
  | 'emerald'
  | 'amber'
  | 'blue'
  | 'indigo'
  | 'rose'
  | 'slate';

export interface AdminSummaryCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: LucideIcon | React.ReactNode;
  variant?: AdminSummaryColorVariant;
  badge?: string;
  isLoading?: boolean;
  onClick?: () => void;
  className?: string;
}

const VARIANT_STYLES: Record<
  AdminSummaryColorVariant,
  {
    iconBg: string;
    border: string;
  }
> = {
  purple: {
    iconBg: 'bg-[#8069BF]/10 text-[#8069BF] border-[#8069BF]/20',
    border: 'hover:border-[#8069BF]/30',
  },
  gold: {
    iconBg: 'bg-[#C9A74D]/15 text-[#9E7D23] border-[#C9A74D]/30',
    border: 'hover:border-[#C9A74D]/40',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    border: 'hover:border-emerald-300',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-600 border-amber-200',
    border: 'hover:border-amber-300',
  },
  blue: {
    iconBg: 'bg-blue-50 text-blue-600 border-blue-200',
    border: 'hover:border-blue-300',
  },
  indigo: {
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    border: 'hover:border-indigo-300',
  },
  rose: {
    iconBg: 'bg-rose-50 text-rose-600 border-rose-200',
    border: 'hover:border-rose-300',
  },
  slate: {
    iconBg: 'bg-slate-100 text-slate-600 border-slate-200',
    border: 'hover:border-slate-300',
  },
};

export const AdminSummaryCard: React.FC<AdminSummaryCardProps> = ({
  label,
  value,
  subtext,
  icon,
  variant = 'purple',
  badge,
  isLoading = false,
  onClick,
  className,
}) => {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.purple;

  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) {
      return icon;
    }
    const IconComponent = icon as React.ComponentType<{ className?: string }>;
    return <IconComponent className="w-5 h-5" />;
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between',
        styles.border,
        onClick && 'cursor-pointer active:scale-[0.99]',
        className
      )}
    >
      <div className="space-y-1 min-w-0 pr-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block truncate">
            {label}
          </span>
          {badge && (
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
              {badge}
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="h-7 w-20 bg-slate-100 animate-pulse rounded-lg mt-0.5" />
        ) : (
          <div className="text-2xl font-extrabold text-[#1F1B26] font-outfit tracking-tight">
            {value}
          </div>
        )}

        {subtext && (
          <p className="text-[11px] text-slate-400 truncate leading-snug">{subtext}</p>
        )}
      </div>

      {icon && (
        <div
          className={cn(
            'w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border shadow-2xs',
            styles.iconBg
          )}
        >
          {renderIcon()}
        </div>
      )}
    </div>
  );
};
