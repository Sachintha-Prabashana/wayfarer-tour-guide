import React from 'react';
import { CalendarDays, Clock, TrendingUp, Car } from 'lucide-react';
import { AdminSummaryCard, AdminSummaryGrid } from '@/components/admin/common';
import { useCurrency } from '@/hooks/useCurrency';
import type { BookingItem } from '@/types/booking';

interface BookingsMetricsCardsProps {
  bookings: BookingItem[];
}

export const BookingsMetricsCards: React.FC<BookingsMetricsCardsProps> = ({ bookings }) => {
  const { formatPrice } = useCurrency();

  const totalCount = bookings.length;
  const newAndQuoted = bookings.filter((b) => {
    const s = (b.status || '').toUpperCase();
    return s === 'NEW' || s === 'QUOTED';
  }).length;
  const confirmedAndOperating = bookings.filter((b) => {
    const s = (b.status || '').toUpperCase();
    return s === 'CONFIRMED' || s === 'IN_PROGRESS';
  }).length;
  const totalPipelineUSD = bookings
    .filter((b) => (b.status || '').toUpperCase() !== 'CANCELLED')
    .reduce((acc, curr) => acc + (curr.quotedPriceUSD || 0), 0);

  return (
    <AdminSummaryGrid columns={4}>
      <AdminSummaryCard
        label="Total Active Bookings"
        value={totalCount}
        subtext="Inquiries & requests"
        icon={CalendarDays}
        variant="purple"
      />
      <AdminSummaryCard
        label="Needs Immediate Action"
        value={newAndQuoted}
        subtext="New / Quoted inquiries"
        icon={Clock}
        variant="amber"
      />
      <AdminSummaryCard
        label="Confirmed & In Logistics"
        value={confirmedAndOperating}
        subtext="Chauffeur / Fleet linked"
        icon={Car}
        variant="emerald"
      />
      <AdminSummaryCard
        label="Pipeline Revenue"
        value={formatPrice(totalPipelineUSD)}
        subtext="Active pipeline estimate"
        icon={TrendingUp}
        variant="gold"
      />
    </AdminSummaryGrid>
  );
};
