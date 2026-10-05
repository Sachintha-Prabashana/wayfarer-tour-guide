import React, { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { useCurrency } from '@/hooks/useCurrency';
import { Compass, CheckCircle2, FileEdit, Sparkles, DollarSign } from 'lucide-react';
import type { TourSummary } from '@/types/tour';

export type TourAdminMetricItem = TourSummary;

interface TourMetricsCardsProps {
  tours: TourAdminMetricItem[];
  totalCount?: number;
}

export const TourMetricsCards: React.FC<TourMetricsCardsProps> = ({ tours, totalCount }) => {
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

  const cards = [
    {
      label: 'Total Packages',
      value: metrics.total,
      icon: Compass,
      color: 'from-[#8069BF]/20 to-[#6752A5]/10 text-[#8069BF] border-[#8069BF]/30',
      badge: 'All Catalogs',
    },
    {
      label: 'Active & Published',
      value: metrics.published,
      icon: CheckCircle2,
      color: 'from-emerald-500/20 to-emerald-600/10 text-emerald-600 border-emerald-500/30',
      badge: 'Live for Guests',
    },
    {
      label: 'Draft / Hidden',
      value: metrics.drafts,
      icon: FileEdit,
      color: 'from-amber-500/20 to-amber-600/10 text-amber-600 border-amber-500/30',
      badge: 'Under Review',
    },
    {
      label: 'Signature Featured',
      value: metrics.featured,
      icon: Sparkles,
      color: 'from-[#C9A74D]/20 to-[#A68832]/10 text-[#C9A74D] border-[#C9A74D]/30',
      badge: 'Hero Spotlight',
    },
    {
      label: 'Average Price',
      value: formatPrice(metrics.avgPrice),
      icon: DollarSign,
      color: 'from-blue-500/20 to-indigo-600/10 text-blue-600 border-blue-500/30',
      badge: 'Per Traveler',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <Card
            key={c.label}
            className="border bg-white shadow-xs rounded-2xl hover:shadow-md transition-all duration-200"
          >
            <CardContent className="p-4 flex flex-col justify-between h-full space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.color} border flex items-center justify-center shrink-0 shadow-xs`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {c.badge}
                </span>
              </div>

              <div>
                <div className="text-xl sm:text-2xl font-black text-[#1F1B26] tracking-tight font-outfit">
                  {c.value}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5 truncate">
                  {c.label}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
