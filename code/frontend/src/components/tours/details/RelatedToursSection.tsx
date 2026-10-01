import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TOURS_DATA } from '@/data/toursData';
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';

interface RelatedToursSectionProps {
  currentTourId: string;
}

export const RelatedToursSection: React.FC<RelatedToursSectionProps> = ({ currentTourId }) => {
  const { formatPrice } = useCurrency();

  const relatedTours = TOURS_DATA.filter(
    (t) => t.id !== currentTourId && !t.aliasIds?.includes(currentTourId),
  ).slice(0, 3);

  if (relatedTours.length === 0) return null;

  return (
    <div className="space-y-6 pt-6 border-t border-[#ece6d9]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#C9A74D] block">
            EXPLORE ALTERNATIVES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1F1B26]">
            Other Curated Itineraries You May Love
          </h2>
        </div>

        <Link
          to={PUBLIC_ROUTES.TOURS}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8069bf] hover:text-[#6752A5] transition-colors"
        >
          <span>View All 14 Packages</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedTours.map((t) => (
          <div
            key={t.id}
            className="group rounded-2xl bg-white border border-slate-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
              <img
                src={t.image}
                alt={t.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-semibold text-white">
                {t.durationDays} Days / {t.durationDays - 1} Nights
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8069bf] block">
                  {t.categoryLabel || t.category}
                </span>
                <h3 className="font-bold text-base text-[#1F1B26] group-hover:text-[#8069bf] transition-colors line-clamp-1">
                  {t.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-light leading-relaxed">
                  {t.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">
                    Starting from
                  </span>
                  <span className="font-extrabold text-[#1F1B26] text-sm">
                    {formatPrice(t.priceUSD)}{' '}
                    <span className="text-xs font-normal text-slate-500">/ person</span>
                  </span>
                </div>

                <Link
                  to={buildTourDetailPath(t.id)}
                  className="inline-flex items-center gap-1 text-[#8069bf] hover:text-[#6752A5] text-xs font-bold transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
