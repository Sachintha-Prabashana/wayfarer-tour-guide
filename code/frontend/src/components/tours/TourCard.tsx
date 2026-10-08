import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { TourPackage } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';
import { buildTourDetailPath } from '@/routes/routePaths';

interface TourCardProps {
  tour: TourPackage;
  imageSrc: string;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, imageSrc }) => {
  const { formatPrice } = useCurrency();

  const tourPath = buildTourDetailPath(tour.slug || String(tour.id));
  const displayPrice = Number(tour.basePrice ?? tour.priceUSD ?? 0);
  const days = tour.durationDays || 1;
  const nights = tour.durationNights || Math.max(0, days - 1);
  const duration = `${days} Days / ${nights} Nights`;

  const destinationNames =
    tour.destinations && tour.destinations.length > 0
      ? tour.destinations.join(' • ')
      : 'Sri Lanka Highlights';

  const pills = [
    tour.categoryLabel || tour.tourType || 'Signature Tour',
    'Private Chauffeur',
    'Customizable',
    'All-Inclusive Fuel',
  ];

  return (
    <Link
      to={tourPath}
      className="group relative rounded-2xl bg-white border border-[#ede7f6] p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/8 hover:-translate-y-1.5 cursor-pointer block"
    >
      <div className="space-y-4">
        {/* Image Container with Floating Badges */}
        <div className="relative h-52 sm:h-56 rounded-xl overflow-hidden bg-slate-200">
          <img
            src={imageSrc}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />

          {/* Top-Left Duration Badge */}
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm border border-white/50 flex items-center gap-1.5">
            <span>{duration}</span>
          </div>

          {/* Top-Right Price Badge */}
          <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-[#e0bd58] text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-md">
            {formatPrice(displayPrice)}{' '}
            <span className="text-[10px] text-slate-300 font-normal">/ person</span>
          </div>

          {/* Hover Overlay Hint */}
          <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-white/90 backdrop-blur-md text-[#1c1924] font-bold text-xs px-4 py-2 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
              Explore Itinerary & Route{' '}
              <ArrowRight className="w-3.5 h-3.5 text-[#ca9e48]" />
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="text-xl font-extrabold text-[#1c1924] group-hover:text-[#1c3829] transition-colors flex items-center justify-between">
            <span>{tour.title}</span>
            <ArrowRight className="w-4 h-4 text-[#ca9e48] opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-xs sm:text-sm text-[#635d72] leading-relaxed min-h-[44px] line-clamp-2">
            {tour.overview ||
              tour.description ||
              'Complete private guided island itinerary tailored with handpicked heritage accommodations and verified private transfers.'}
          </p>
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {pills.map((pill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-semibold bg-[#faf6eb] text-[#7a591e] border border-[#f0e6cf]"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Meta Information Bar */}
      <div className="pt-4 border-t border-[#ede7f6] flex items-center justify-between text-xs text-[#746e82] font-medium">
        <span className="flex items-center gap-1 truncate max-w-[58%] text-[11px]">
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
};
