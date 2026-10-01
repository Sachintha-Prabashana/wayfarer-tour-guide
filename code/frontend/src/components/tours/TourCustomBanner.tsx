import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, SlidersHorizontal, Compass } from 'lucide-react';
import { PUBLIC_ROUTES } from '@/routes/routePaths';

export const TourCustomBanner: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-14">
      <div className="relative rounded-3xl bg-gradient-to-r from-[#2a1b4e] via-[#412875] to-[#1e1338] p-8 sm:p-12 text-white overflow-hidden shadow-2xl border border-[#8069bf]/30">
        {/* Background Glowing Accents */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#ca9e48]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-72 h-72 bg-[#8069bf]/25 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ca9e48]/20 border border-[#ca9e48]/40 text-[#e6bf65] text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Tailor-Made Expeditions</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Can't find your ideal tour package?
            </h2>

            <p className="text-purple-100/90 text-sm sm:text-base font-light leading-relaxed">
              Design a 100% custom Sri Lanka itinerary tailored to your exact budget, preferred
              pace, vehicle style, and dream destinations. Our travel specialists will craft every
              detail for you.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3.5">
            <Link
              to={PUBLIC_ROUTES.QUOTE_REQUEST}
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#ca9e48] to-[#d8b056] hover:from-[#b88f3a] hover:to-[#ca9e48] text-[#1b132b] font-extrabold text-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-102 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Plan a Custom Tour</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to={PUBLIC_ROUTES.CONTACT}
              className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-md border border-white/20 transition cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#ca9e48]" />
              <span>Talk to Travel Specialist</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
