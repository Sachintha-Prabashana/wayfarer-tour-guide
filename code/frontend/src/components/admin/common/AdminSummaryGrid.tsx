import React from 'react';
import { cn } from '@/utils/cn';

export interface AdminSummaryGridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

const COLUMN_CLASSES = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
};

export const AdminSummaryGrid: React.FC<AdminSummaryGridProps> = ({
  children,
  columns = 4,
  className,
}) => {
  return (
    <div className={cn('grid gap-3 sm:gap-4', COLUMN_CLASSES[columns], className)}>
      {children}
    </div>
  );
};
