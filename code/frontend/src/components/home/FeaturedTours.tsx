import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { PUBLIC_ROUTES, buildTourDetailPath } from '@/routes/routePaths';
import { useFeaturedToursQuery } from '@/hooks/queries/useToursQuery';
import { useCurrency } from '@/hooks/useCurrency';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';

export const FeaturedTours: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { data: featuredTours = [], isLoading } = useFeaturedToursQuery(3);

  return (
    <section id="tours" className="bg-[#f4eff6]/95 py-20 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#c9a74d] uppercase block">
              CURATED ITINERARIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Experience Sri Lanka
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From ancient sacred temples to wild sapphire coasts — every tour is personally guided
              with luxury private transfers.
            </p>
          </div>

          {/* Right Section Link */}
          <Link
            to={PUBLIC_ROUTES.TOURS}
            className="inline-flex items-center gap-1.5 text-[#8069bf] hover:text-[#6b46c1] font-semibold text-sm transition-colors group self-start md:self-end"
          >
            <span>View all packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tour Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4 animate-pulse h-96"
              >
                <div className="h-48 bg-slate-100 rounded-xl w-full" />
                <div className="h-4 bg-slate-100 rounded w-1/3" />
                <div className="h-6 bg-slate-100 rounded w-3/4" />
                <div className="h-4 bg-slate-100 rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTours.map((tour) => {
              const image = tour.imageUrl || sigiriyaImg;
              const duration = `${tour.durationDays} Days / ${tour.durationNights || Math.max(0, tour.durationDays - 1)} Nights`;
              const priceUSD = tour.basePrice ? Number(tour.basePrice) : 450;
              const destinationNames =
                tour.destinations && tour.destinations.length > 0
                  ? tour.destinations.map((d) => d.name).join(' • ')
                  : tour.destination?.name || 'Sri Lanka Highlights';
              const tourPath = buildTourDetailPath(tour.slug || String(tour.id));

              return (
                <div
                  key={tour.id}
                  className="group flex flex-col rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <Link to={tourPath} className="relative h-64 w-full overflow-hidden bg-slate-100 block">
                    <img
                      src={image}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Duration Badge (Top Left) */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-md text-xs font-semibold bg-slate-950/80 backdrop-blur-md text-white shadow-xs">
                        {duration}
                      </span>
                    </div>

                    {/* Featured Badge */}
                    {tour.isFeatured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-md text-xs backdrop-blur-md shadow-xs bg-[#c9a74d]/90 text-white font-bold flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>Featured</span>
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-medium text-[#8069bf] block">
                        {tour.tourType || 'Curated Signature Tour'}
                      </span>
                      <Link to={tourPath} className="block">
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#8069bf] transition-colors leading-snug">
                          {tour.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-400 font-medium">{destinationNames}</p>
                      {tour.description && (
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 pt-1">
                          {tour.description}
                        </p>
                      )}
                    </div>

                    {/* Bottom Pricing & Action Link */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] text-slate-400 block font-medium">
                          Starting from
                        </span>
                        <div className="text-slate-900 font-extrabold text-base">
                          From {formatPrice(priceUSD)}{' '}
                          <span className="text-slate-500 font-normal text-xs">/ person</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={tourPath}
                          className="p-2 rounded-lg text-slate-400 hover:text-[#8069bf] hover:bg-slate-100 transition cursor-pointer"
                          title="View Tour Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>

                        <Link
                          to={tourPath}
                          className="inline-flex items-center gap-1 text-[#8069bf] hover:text-[#6b46c1] text-xs font-bold transition-colors cursor-pointer"
                        >
                          <span>View Tour</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
