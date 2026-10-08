import React, { useMemo } from 'react';
import { Compass, CheckCircle2, FileEdit, Sparkles, DollarSign } from 'lucide-react';
import { useCurrency } from '@/hooks/useCurrency';
import { AdminSummaryCard, AdminSummaryGrid, type AdminSummaryColorVariant } from '@/components/admin/common';
import type { TourSummary } from '@/types/tour';

export type TourAdminMetricItem = TourSummary;

interface TourMetricsCardsProps {
  tours: TourAdminMetricItem[];
  totalCount?: number;
  isLoading?: boolean;
}

export const TourMetricsCards: React.FC<TourMetricsCardsProps> = ({ tours, totalCount, isLoading = false }) => {
  const { formatPrice } = useCurrency();

  const metrics = useMemo(() => {
    const total = totalCount !== undefined ? totalCount : tours.length;
    const published = tours.filter((t) => t.status === 'PUBLISHED').length;
    const drafts = tours.filter((t) => t.status === 'DRAFT').length;
    const featured = tours.filter((t) => t.isFeatured).length;
    const totalPrice = tours.reduce(
      (acc, t) => acc + (t.basePrice ? Number(t.basePrice) : 0),
      0,
    );
    const avgPrice = tours.length > 0 ? Math.round(totalPrice / tours.length) : 0;

    return { total, published, drafts, featured, avgPrice };
  }, [tours, totalCount]);

  const cards: Array<{
    label: string;
    value: string | number;
    icon: typeof Compass;
    variant: AdminSummaryColorVariant;
    badge: string;
  }> = [
    {
      label: 'Total Packages',
      value: metrics.total,
      icon: Compass,
      variant: 'purple',
      badge: 'All Catalogs',
    },
    {
      label: 'Active & Published',
      value: metrics.published,
      icon: CheckCircle2,
      variant: 'emerald',
      badge: 'Live for Guests',
    },
    {
      label: 'Draft / Hidden',
      value: metrics.drafts,
      icon: FileEdit,
      variant: 'amber',
      badge: 'Under Review',
    },
    {
      label: 'Signature Featured',
      value: metrics.featured,
      icon: Sparkles,
      variant: 'gold',
      badge: 'Hero Spotlight',
    },
    {
      label: 'Average Price',
      value: formatPrice(metrics.avgPrice),
      icon: DollarSign,
      variant: 'blue',
      badge: 'Per Traveler',
    },
  ];

  return (
    <AdminSummaryGrid columns={5}>
      {cards.map((c) => (
        <AdminSummaryCard
          key={c.label}
          label={c.label}
          value={c.value}
          icon={c.icon}
          variant={c.variant}
          badge={c.badge}
          isLoading={isLoading}
        />
      ))}
    </AdminSummaryGrid>
  );
};

