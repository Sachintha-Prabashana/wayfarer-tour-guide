import React from 'react';
import {
  Sparkles,
  PhoneForwarded,
  FileText,
  CheckCircle2,
  Car,
  UserCheck,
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
  switch (status) {
    case 'new':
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
    case 'contacted':
      return (
        <Badge
          className={cn(
            'bg-sky-500/15 text-sky-700 border-sky-500/30 hover:bg-sky-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <PhoneForwarded className="w-3 h-3 text-sky-600" />}
          <span>Contacted</span>
        </Badge>
      );
    case 'quoted':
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
    case 'confirmed':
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
    case 'vehicle_assigned':
      return (
        <Badge
          className={cn(
            'bg-indigo-500/15 text-indigo-700 border-indigo-500/30 hover:bg-indigo-500/20 font-semibold',
            className,
          )}
        >
          {showIcon && <Car className="w-3 h-3 text-indigo-600" />}
          <span>Vehicle Assigned</span>
        </Badge>
      );
    case 'driver_assigned':
      return (
        <Badge
          className={cn(
            'bg-purple-600/15 text-purple-800 border-purple-600/30 hover:bg-purple-600/20 font-semibold',
            className,
          )}
        >
          {showIcon && <UserCheck className="w-3 h-3 text-purple-700" />}
          <span>Driver Assigned</span>
        </Badge>
      );
    case 'completed':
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
    case 'cancelled':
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
      return <Badge>{status}</Badge>;
  }
};
