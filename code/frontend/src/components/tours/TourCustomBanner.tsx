import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { buildWhatsAppInquiryUrl } from '@/utils/whatsapp';

export const TourCustomBanner: React.FC = () => {
  const { data: publicSettings } = usePublicSettingsQuery();
  const adminPhone = publicSettings?.agencyProfile?.whatsappNumber || '+94 77 123 4567';
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-14">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-950/15 min-h-[340px] flex items-center">
        {/* Background Image */}
        <img
          src="/images/bespoke_banner_bg.jpg"
          alt="Luxury Sri Lanka Landscape & Rainforest"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/50" />
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px]" />

        <div className="relative z-10 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left w-full">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#3a301d]/90 border border-[#8a7238]/60 text-[#e0bd58] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#e0bd58]" />
              <span>100% Bespoke Itinerary Planning</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Can't find your ideal tour package?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Design a 100% custom Sri Lanka itinerary tailored to your exact budget, preferred
              pace, vehicle style, and dream destinations. Our local team will craft every detail for you.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-4">
            <Link
              to={PUBLIC_ROUTES.QUOTE_REQUEST}
              className="px-6 py-3.5 rounded-xl bg-[#cbb059] hover:bg-[#b89e47] text-slate-950 font-extrabold text-sm flex items-center gap-2 transition shadow-xl shadow-amber-950/30 hover:scale-[1.02] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Plan a Custom Tour</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={buildWhatsAppInquiryUrl(adminPhone, {
                type: 'general',
                subject: 'Custom Tour Itinerary Consultation',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/20 transition flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Talk to Travel Specialist</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
