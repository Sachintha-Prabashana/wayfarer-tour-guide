import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { usePublicToursQuery } from '@/hooks/queries/useToursQuery';
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';

interface RelatedToursSectionProps {
  currentTourId: string | number;
}

export const RelatedToursSection: React.FC<RelatedToursSectionProps> = ({ currentTourId }) => {
  const { formatPrice } = useCurrency();
  const { data } = usePublicToursQuery({ limit: 12 });

  const allTours = data?.data || [];
  const totalCount = data?.total || allTours.length;

  const relatedTours = allTours
    .filter(
      (t) =>
        String(t.id) !== String(currentTourId) &&
        t.slug !== String(currentTourId),
    )
    .slice(0, 3);

  if (relatedTours.length === 0) return null;

  return (
    <div className="space-y-6 pt-8 border-t border-[#ece6d9]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#1c3829] block">
            EXPLORE ALTERNATIVES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17151e] tracking-tight">
            Other Curated Itineraries You May Love
          </h2>
        </div>

        <Link
          to={PUBLIC_ROUTES.TOURS}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1c3829] hover:text-[#7a591e] transition-colors group"
        >
          <span>View All {totalCount > 0 ? `${totalCount} ` : ''}Packages</span>
          <ArrowRight className="w-4 h-4 text-[#ca9e48] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedTours.map((t) => {
          const imgSrc = t.imageUrl || sigiriyaImg;
          const price = t.basePrice ? Number(t.basePrice) : 450;
          const tourLink = buildTourDetailPath(t.slug || String(t.id));
          const days = t.durationDays || 1;
          const nights = t.durationNights || Math.max(0, days - 1);
          const duration = `${days} Days / ${nights} Nights`;
          const destinationNames =
            t.destinations && t.destinations.length > 0
              ? t.destinations.map((d) => d.name).join(' • ')
              : t.destination?.name || 'Sri Lanka Highlights';
          const pills = [
            t.tourType || 'Curated Itinerary',
            'Private Chauffeur',
            'Customizable',
          ];

          return (
            <Link
              key={t.id}
              to={tourLink}
              className="group relative rounded-2xl bg-white border border-[#ede7f6] p-5 sm:p-6 flex flex-col justify-between space-y-4 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/8 hover:-translate-y-1.5 cursor-pointer block"
            >
              <div className="space-y-3.5">
                {/* Image Container with Floating Badges */}
                <div className="relative h-48 sm:h-52 rounded-xl overflow-hidden bg-slate-200">
                  <img
                    src={imgSrc}
                    alt={t.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Top-Left Duration Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-lg shadow-sm border border-white/50 flex items-center gap-1.5">
                    <span>{duration}</span>
                  </div>

                  {/* Top-Right Price Badge */}
                  <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-[#e0bd58] text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-md">
                    {formatPrice(price)}{' '}
                    <span className="text-[10px] text-slate-300 font-normal">/ person</span>
                  </div>

                  {/* Hover Overlay Hint */}
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-md text-[#1c1924] font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      Explore Itinerary & Route{' '}
                      <ArrowRight className="w-3.5 h-3.5 text-[#ca9e48]" />
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-1.5">
                  <h3 className="text-lg font-extrabold text-[#1c1924] group-hover:text-[#1c3829] transition-colors flex items-center justify-between">
                    <span>{t.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#ca9e48] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  {t.description && (
                    <p className="text-xs text-[#635d72] leading-relaxed line-clamp-2">
                      {t.description}
                    </p>
                  )}
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {pills.map((pill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold bg-[#faf6eb] text-[#7a591e] border border-[#f0e6cf]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Meta Information Bar */}
              <div className="pt-3 border-t border-[#ede7f6] flex items-center justify-between text-xs text-[#746e82] font-medium">
                <span className="flex items-center gap-1 truncate max-w-[55%] text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
                  <span className="truncate text-slate-600">{destinationNames}</span>
                </span>
                <span className="text-xs font-extrabold text-[#1c3829] group-hover:text-[#ca9e48] flex items-center gap-1 transition-colors shrink-0">
                  <span>Explore & Book</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#ca9e48]" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
