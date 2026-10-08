import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Compass, AlertCircle } from 'lucide-react';
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths';
import { useFeaturedToursQuery } from '@/hooks/queries/useToursQuery';
import { useCurrency } from '@/hooks/useCurrency';

export const FeaturedTours: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { data: featuredTours = [], isLoading, isError } = useFeaturedToursQuery(3);

  const hasTours = featuredTours.length > 0;

  return (
    <section id="tours" className="bg-[#faf7fc] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1c3829] block">
              CURATED ITINERARIES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17151e] tracking-tight leading-tight">
              Experience Sri Lanka
            </h2>
            <p className="text-[#5d586c] text-sm sm:text-base leading-relaxed">
              From ancient sacred temples to wild sapphire coasts — every tour is personally guided
              with luxury private transfers.
            </p>
          </div>

          {/* Right Section Link */}
          <Link
            to={PUBLIC_ROUTES.TOURS}
            className="inline-flex items-center gap-1.5 text-[#1c3829] hover:text-[#7a591e] font-bold text-xs sm:text-sm transition-colors group self-start md:self-end"
          >
            <span>View all packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#ca9e48]" />
          </Link>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-white border border-[#ede7f6] p-6 space-y-5 animate-pulse"
              >
                <div className="h-52 sm:h-56 rounded-xl bg-slate-200/80" />
                <div className="space-y-3">
                  <div className="h-6 w-3/4 bg-slate-200/80 rounded-md" />
                  <div className="h-4 w-full bg-slate-200/60 rounded-md" />
                  <div className="h-4 w-2/3 bg-slate-200/60 rounded-md" />
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="h-6 w-20 bg-slate-200/60 rounded-md" />
                  <div className="h-6 w-24 bg-slate-200/60 rounded-md" />
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between">
                  <div className="h-4 w-24 bg-slate-200/60 rounded" />
                  <div className="h-4 w-20 bg-slate-200/60 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="text-center py-12 bg-rose-50/50 border border-rose-100 rounded-3xl p-8 max-w-lg mx-auto space-y-3">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Itineraries Unavailable</h3>
            <p className="text-xs text-slate-500">
              Unable to load tour packages at the moment. Please try again or contact our travel desk directly.
            </p>
          </div>
        )}

        {/* Empty State (When DB has 0 tours) */}
        {!isLoading && !isError && !hasTours && (
          <div className="text-center py-12 bg-white border border-[#ede7f6] rounded-3xl p-8 max-w-lg mx-auto space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#1c3829]/10 text-[#1c3829] flex items-center justify-center mx-auto">
              <Compass className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">Curated Itineraries Updating</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Our pre-designed tour packages are currently being updated in the system. You can design your own bespoke tour or request a custom itinerary.
              </p>
            </div>
            <div className="pt-2">
              <Link
                to={PUBLIC_ROUTES.CUSTOM_TOUR}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1c3829] text-white text-xs font-bold hover:bg-[#14291e] transition shadow-md cursor-pointer"
              >
                <span>Design Custom Tour</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ca9e48]" />
              </Link>
            </div>
          </div>
        )}

        {/* Database Tours Grid */}
        {!isLoading && !isError && hasTours && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.map((tour) => {
              const image = tour.imageUrl || '/images/sigiriya.jpg';
              const days = tour.durationDays || 1;
              const nights = tour.durationNights || Math.max(0, days - 1);
              const duration = `${days} Days / ${nights} Nights`;
              const priceUSD = tour.basePrice ? Number(tour.basePrice) : 450;
              const destinationNames =
                tour.destinations && tour.destinations.length > 0
                  ? tour.destinations.map((d) => d.name).join(' • ')
                  : tour.destination?.name || 'Sri Lanka Highlights';
              const tourPath = buildTourDetailPath(tour.slug || String(tour.id));
              const pills = [
                tour.tourType || 'Curated Signature Tour',
                'Private Chauffeur',
                'Customizable',
                'All-Inclusive Fuel',
              ];

              return (
                <Link
                  key={tour.id}
                  to={tourPath}
                  className="group relative rounded-2xl bg-white border border-[#ede7f6] p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/8 hover:-translate-y-1.5 cursor-pointer block"
                >
                  <div className="space-y-4">
                    {/* Image Container with Floating Badges */}
                    <div className="relative h-52 sm:h-56 rounded-xl overflow-hidden bg-slate-200">
                      <img
                        src={image}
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
                        {formatPrice(priceUSD)}{' '}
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
                        {tour.description ||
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
                      <MapPin className="w-3.5 h-3.5 text-[#ca9e48]" />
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
        )}
      </div>
    </section>
  );
};
