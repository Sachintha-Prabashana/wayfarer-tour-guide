import React from 'react';
import { Compass, Sparkles, CheckCircle2 } from 'lucide-react';

interface TourHeaderStatsProps {
  totalPublishedCount: number;
  filteredCount: number;
}

export const TourHeaderStats: React.FC<TourHeaderStatsProps> = ({
  totalPublishedCount,
  filteredCount,
}) => {
  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f4eff6] via-[#faf8f5] to-[#faf8f5] border-b border-[#e5dfeb]/60 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-r from-[#ca9e48]/10 via-[#8069bf]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center space-y-5 relative z-10">
        {/* Top Tag & Quick Stats Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-[#ca9e48]/30 shadow-xs">
          <div className="flex items-center gap-1.5 text-[#1b3829] text-xs font-bold tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5 text-[#ca9e48] animate-spin-slow" />
            <span>Curated Expeditions</span>
          </div>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <div className="flex items-center gap-1 text-xs font-semibold text-[#8069bf]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{totalPublishedCount} Published Tours Available</span>
          </div>
        </div>

        {/* Main Page Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1b3829] leading-tight">
          Handcrafted Sri Lanka Journeys
        </h1>

        {/* Subtitle / Description */}
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Private chauffeur-guided itineraries through UNESCO ancient citadels, high-altitude tea
          plantations, wildlife sanctuaries & pristine coastal reserves.
        </p>

        {/* System Stats Bar */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>100% Private Chauffeured Vehicles</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Customizable Itineraries</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Verified Star Ratings</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#1b3829] bg-[#ca9e48]/15 px-2 py-0.5 rounded-md text-[#9e7d2e]">
              Showing {filteredCount} of {totalPublishedCount} Packages
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
