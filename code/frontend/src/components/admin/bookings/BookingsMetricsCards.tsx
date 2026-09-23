import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { useCurrency } from '@/hooks/useCurrency';
import type { BookingItem } from '@/types/booking';
import {
  CalendarDays,
  Clock,
  TrendingUp,
  Car,
} from 'lucide-react';

interface BookingsMetricsCardsProps {
  bookings: BookingItem[];
}

export const BookingsMetricsCards: React.FC<BookingsMetricsCardsProps> = ({
  bookings,
}) => {
  const { formatPrice } = useCurrency();

  const totalCount = bookings.length;
  const newAndContacted = bookings.filter(
    (b) => b.status === 'new' || b.status === 'contacted'
  ).length;
  const confirmedAndOperating = bookings.filter(
    (b) =>
      b.status === 'confirmed' ||
      b.status === 'vehicle_assigned' ||
      b.status === 'driver_assigned'
  ).length;
  const totalPipelineUSD = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((acc, curr) => acc + (curr.quotedPriceUSD || 0), 0);

  const metrics = [
    {
      title: 'Total Active Bookings',
      value: totalCount,
      subtext: 'Inquiries & requests',
      icon: CalendarDays,
      iconBg: 'bg-[#8069BF]/15 text-[#8069BF]',
    },
    {
      title: 'Needs Immediate Action',
      value: newAndContacted,
      subtext: 'New / Contacted leads',
      icon: Clock,
      iconBg: 'bg-amber-500/15 text-amber-600',
    },
    {
      title: 'Confirmed & In Logistics',
      value: confirmedAndOperating,
      subtext: 'Chauffeur / Fleet linked',
      icon: Car,
      iconBg: 'bg-emerald-500/15 text-emerald-600',
    },
    {
      title: 'Pipeline Revenue',
      value: formatPrice(totalPipelineUSD),
      subtext: 'Active pipeline estimate',
      icon: TrendingUp,
      iconBg: 'bg-[#C9A74D]/20 text-[#8a6819]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((item, idx) => {
        const Icon = item.icon;
        return (
          <Card
            key={idx}
            className="border border-slate-200/80 bg-white/80 backdrop-blur-md shadow-xs hover:shadow-md transition-shadow"
          >
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#79767D] block">
                  {item.title}
                </span>
                <div className="text-2xl font-extrabold text-[#1F1B26]">
                  {item.value}
                </div>
                <span className="text-[11px] text-slate-500 block">
                  {item.subtext}
                </span>
              </div>
              <div className={`p-3 rounded-2xl ${item.iconBg} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
