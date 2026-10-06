import React from 'react';
import {
  Sparkles,
  FileText,
  CheckCircle2,
  Clock,
  CheckCheck,
  XCircle,
} from 'lucide-react';
import type { BookingStatus } from '@/types/booking';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';

interface BookingStatusBadgeProps {
  status: BookingStatus;
  className?: string;
  showIcon?: boolean;
}

export const BookingStatusBadge: React.FC<BookingStatusBadgeProps> = ({
  status,
  className,
  showIcon = true,
}) => {
  const normalized = (status || '').toUpperCase();

  switch (normalized) {
    case 'NEW':
      return (
        <Badge
          className={cn(
            'bg-[#8069BF]/15 text-[#8069BF] border-[#8069BF]/30 hover:bg-[#8069BF]/20 font-semibold',
            className,
          )}
        >
          {showIcon && <Sparkles className="w-3 h-3 text-[#8069BF]" />}
          <span>New Request</span>
        </Badge>
      );
    case 'QUOTED':
      return (
        <Badge
          className={cn(
            'bg-[#C9A74D]/20 text-[#8a6819] border-[#C9A74D]/40 hover:bg-[#C9A74D]/30 font-semibold',
            className,
          )}
        >
          {showIcon && <FileText className="w-3 h-3 text-[#8a6819]" />}
          <span>Quoted</span>
        </Badge>
      );
    case 'CONFIRMED':
      return (
        <Badge
          className={cn(
            'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 hover:bg-emerald-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
          <span>Confirmed</span>
        </Badge>
      );
    case 'IN_PROGRESS':
      return (
        <Badge
          className={cn(
            'bg-indigo-500/15 text-indigo-700 border-indigo-500/30 hover:bg-indigo-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <Clock className="w-3 h-3 text-indigo-600" />}
          <span>In Progress</span>
        </Badge>
      );
    case 'COMPLETED':
      return (
        <Badge
          className={cn(
            'bg-teal-500/15 text-teal-800 border-teal-500/30 hover:bg-teal-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <CheckCheck className="w-3 h-3 text-teal-700" />}
          <span>Completed</span>
        </Badge>
      );
    case 'CANCELLED':
      return (
        <Badge
          className={cn(
            'bg-rose-500/15 text-rose-700 border-rose-500/30 hover:bg-rose-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <XCircle className="w-3 h-3 text-rose-600" />}
          <span>Cancelled</span>
        </Badge>
      );
    default:
      return <Badge className={className}>{status}</Badge>;
  }
};

