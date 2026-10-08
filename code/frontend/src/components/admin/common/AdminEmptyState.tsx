import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { RotateCcw } from 'lucide-react';
import { TableRow, TableCell } from '@/components/ui/Table';
import { AdminButton } from './AdminButton';
import { cn } from '@/utils/cn';

export interface AdminEmptyStateProps {
  icon?: LucideIcon | React.ReactNode;
  title: string;
  description?: string | React.ReactNode;
  action?: {
    label: string;
    onClick?: () => void;
    to?: string;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
  };
  onClearFilters?: () => void;
  clearFiltersLabel?: string;
  compact?: boolean;
  isInTable?: boolean;
  className?: string;
}

export const AdminEmptyState: React.FC<AdminEmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  onClearFilters,
  clearFiltersLabel = 'Clear Filters',
  compact = false,
  className,
}) => {
  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) {
      return icon;
    }
    const IconComponent = icon as React.ComponentType<{ className?: string }>;
    return <IconComponent className={cn(compact ? 'w-5 h-5' : 'w-6 h-6')} />;
  };

  const content = (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center mx-auto',
        compact ? 'py-6 px-4 max-w-sm' : 'py-12 sm:py-16 px-6 max-w-md',
        className
      )}
    >
      {icon && (
        <div
          className={cn(
            'rounded-2xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center mb-3.5 border border-[#8069BF]/15 shrink-0 shadow-2xs',
            compact ? 'w-10 h-10' : 'w-12 h-12'
          )}
        >
          {renderIcon()}
        </div>
      )}

      <h3
        className={cn(
          'font-bold text-[#1F1B26] tracking-tight font-outfit',
          compact ? 'text-sm' : 'text-base sm:text-lg'
        )}
      >
        {title}
      </h3>

      {description && (
        <p
          className={cn(
            'text-slate-500 mt-1.5 leading-relaxed font-normal',
            compact ? 'text-xs' : 'text-xs sm:text-sm'
          )}
        >
          {description}
        </p>
      )}

      {(action || onClearFilters) && (
        <div className="mt-5 flex items-center justify-center gap-2.5 flex-wrap">
          {onClearFilters && (
            <AdminButton
              variant="outline"
              size="sm"
              icon={<RotateCcw className="w-3.5 h-3.5 text-slate-500" />}
              onClick={onClearFilters}
            >
              {clearFiltersLabel}
            </AdminButton>
          )}

          {action && (
            <AdminButton
              variant={action.variant || 'primary'}
              size="sm"
              icon={action.icon}
              onClick={action.onClick}
              to={action.to}
            >
              {action.label}
            </AdminButton>
          )}
        </div>
      )}
    </div>
  );

  return content;
};

export interface AdminTableEmptyStateProps extends AdminEmptyStateProps {
  colSpan: number;
}

export const AdminTableEmptyState: React.FC<AdminTableEmptyStateProps> = ({
  colSpan,
  ...props
}) => {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="p-0">
        <AdminEmptyState {...props} isInTable={true} />
      </TableCell>
    </TableRow>
  );
};
