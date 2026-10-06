import React from 'react';
import { X, Clock, Star, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import type { TourPackage } from '@/types/tour';
import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';

interface TourQuickViewModalProps {
  tour: TourPackage | null;
  onClose: () => void;
}

export const TourQuickViewModal: React.FC<TourQuickViewModalProps> = ({ tour, onClose }) => {
  const { formatPrice } = useCurrency();
  if (!tour) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#171c19] border border-stone-800 rounded-3xl shadow-2xl text-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-950/70 hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Hero */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl">
          <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171c19] via-[#171c19]/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#c59e4b]/20 text-[#e0bd58] border border-[#c59e4b]/40 backdrop-blur-md capitalize">
                {tour.category} Tour
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/60 text-slate-300 border border-slate-700/60 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#c59e4b]" /> {tour.durationDays || 1} Days /{' '}
                {tour.durationNights ?? Math.max(0, (tour.durationDays || 1) - 1)} Nights
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {tour.title}
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl">{tour.subtitle}</p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-100 mb-3 flex items-center gap-2">
                <Star className="w-5 h-5 text-[#c59e4b] fill-[#c59e4b]" /> Key Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(tour.highlights || []).map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-stone-800/80 text-xs text-slate-300"
                  >
                    <CheckCircle className="w-4 h-4 text-[#c59e4b] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-100 mb-3">
                Day-by-Day Itinerary Preview
              </h3>
              <div className="space-y-3">
                {(tour.itinerary || []).map((dayItem) => (
                  <div
                    key={dayItem.day}
                    className="p-3.5 rounded-xl bg-slate-950/50 border border-stone-800/60 flex gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#c59e4b]/15 border border-[#c59e4b]/30 text-[#e0bd58] font-bold text-xs flex items-center justify-center shrink-0">
                      D{dayItem.day}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">{dayItem.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{dayItem.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing & Booking Card */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-stone-800 space-y-5">
              <div className="flex items-baseline justify-between border-b border-stone-800/80 pb-4">
                <div>
                  <span className="text-xs text-slate-400 block uppercase font-medium">
                    Starting From
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#e0bd58]">
                    {formatPrice(tour.priceUSD || 0)}
                  </span>
                  <span className="text-xs text-slate-400"> / Person</span>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#c59e4b] text-sm font-bold justify-end">
                    <Star className="w-4 h-4 fill-[#c59e4b]" /> {tour.rating || 5.0}
                  </div>
                  <span className="text-[11px] text-slate-400">({tour.reviewsCount || 0} reviews)</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <span className="font-semibold text-slate-200 block mb-1">What's Included:</span>
                {(tour.included || []).map((inc, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c59e4b] shrink-0" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              <Link
                to={PUBLIC_ROUTES.QUOTE_REQUEST}
                onClick={onClose}
                className="w-full py-3.5 px-4 rounded-xl bg-[#c59e4b] hover:bg-[#b88f3a] text-[#0c261e] font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/20 transition hover:scale-[1.02]"
              >
                Customize & Book Package <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
