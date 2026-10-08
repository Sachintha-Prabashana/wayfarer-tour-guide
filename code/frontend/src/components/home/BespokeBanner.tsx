import React from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { Pencil, ShieldCheck } from 'lucide-react';

export const BespokeBanner: React.FC = () => {
  return (
    <section id="bespoke" className="bg-[#f4eff6]/95 py-16 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-950/10 min-h-[380px] sm:min-h-[420px] flex items-center">
          {/* Background Image */}
          <img
            src="/images/bespoke_banner_bg.jpg"
            alt="Dark tropical rainforest foliage"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Dark Overlay Gradient matching design */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/50" />
          <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-[1px]" />

          {/* Content Box */}
          <div className="relative z-10 p-8 sm:p-14 lg:p-16 space-y-6 max-w-3xl">
            {/* Top Gold Badge */}
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-md bg-[#3a301d]/90 border border-[#8a7238]/60 text-[#e0bd58] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                100% Bespoke Itinerary Planning
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Don’t see your ideal trip?
              <br className="hidden sm:inline" /> Let us build it for you.
            </h2>

            {/* Paragraph */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Tell us your travel dates, preferred pace, must-see spots, and culinary cravings. Our
              local team will curate a unique day-by-day itinerary tailored to you within 24 hours.
            </p>

            {/* Action Row */}
            <div className="pt-2 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                to={PUBLIC_ROUTES.QUOTE_REQUEST}
                className="px-6 py-3.5 rounded-xl bg-[#cbb059] hover:bg-[#b89e47] text-slate-950 font-extrabold text-sm flex items-center gap-2 transition shadow-xl shadow-amber-950/30 hover:scale-[1.02]"
              >
                Plan Your Custom Tour <Pencil className="w-4 h-4 shrink-0 stroke-[2.5]" />
              </Link>

              <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
                <ShieldCheck className="w-4 h-4 text-[#cbb059] shrink-0" />
                <span>Zero booking pressure • Free revisions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
