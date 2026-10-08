import React from 'react';
import { Luggage, ArrowRight, Car, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildFleetDetailPath } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';
import { usePublicVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
import { getVehicleTypePresentation } from '@/types/fleet';

export const FleetShowcase: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { data: vehicleTypes, isLoading, isError } = usePublicVehicleTypesQuery();

  const presentations = (vehicleTypes || []).map(getVehicleTypePresentation);

  return (
    <section id="fleet" className="bg-[#faf7fc] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1c3829]">
            Chauffeured Fleet
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17151e] tracking-tight leading-tight">
            Travel in Absolute Comfort
          </h2>
          <p className="text-[#5d586c] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Every Wayfarer journey includes our verified, English-speaking driver-guides, fully
            insured modern vehicles, complimentary bottled water, and mobile Wi-Fi onboard.
          </p>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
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

        {/* Error Fallback */}
        {!isLoading && isError && (
          <div className="text-center py-12 bg-rose-50/50 border border-rose-100 rounded-3xl p-8 max-w-lg mx-auto space-y-3">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Fleet Availability Unavailable</h3>
            <p className="text-xs text-slate-500">
              Unable to load fleet vehicle tiers at the moment. Please try again or contact our
              travel desk directly.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && presentations.length === 0 && (
          <div className="text-center py-12 bg-white border border-[#ede7f6] rounded-3xl p-8 max-w-lg mx-auto space-y-3 shadow-sm">
            <Car className="w-8 h-8 text-[#1c3829] mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Fleet Tiers Updating</h3>
            <p className="text-xs text-slate-500">
              Our vehicle tiers and charter options are currently being updated. Please contact
              support for instant custom quotes.
            </p>
          </div>
        )}

        {/* Fleet Cards Grid */}
        {!isLoading && !isError && presentations.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {presentations.map((vehicle) => (
              <Link
                key={vehicle.id}
                to={buildFleetDetailPath(vehicle.id)}
                className="group relative rounded-2xl bg-white border border-[#ede7f6] p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/8 hover:-translate-y-1.5 cursor-pointer block"
              >
                <div className="space-y-4">
                  {/* Image Container with Floating Pax Badge */}
                  <div className="relative h-52 sm:h-56 rounded-xl overflow-hidden bg-slate-200">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />

                    {/* Top-Left Capacity Badge */}
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm border border-white/50 flex items-center gap-1.5">
                      <span>{vehicle.guestBadge}</span>
                    </div>

                    {/* Top-Right Daily Rate */}
                    <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-[#e0bd58] text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-md">
                      {formatPrice(vehicle.pricePerDayUSD)}{' '}
                      <span className="text-[10px] text-slate-300 font-normal">/ day</span>
                    </div>

                    {/* Hover Overlay Hint */}
                    <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-white/90 backdrop-blur-md text-[#1c1924] font-bold text-xs px-4 py-2 rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        Explore Vehicle Specs & Pricing{' '}
                        <ArrowRight className="w-3.5 h-3.5 text-[#ca9e48]" />
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-[#1c1924] group-hover:text-[#1c3829] transition-colors flex items-center justify-between">
                      <span>{vehicle.name}</span>
                      <ArrowRight className="w-4 h-4 text-[#ca9e48] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#635d72] leading-relaxed min-h-[44px]">
                      {vehicle.description}
                    </p>
                  </div>

                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {vehicle.pills.map((pill, idx) => (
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
                  <span className="italic text-slate-600">{vehicle.model}</span>
                  <span className="text-[11px] text-[#1c3829] font-semibold flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-[#ca9e48]" /> {vehicle.luggageCount} bags
                    max
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
