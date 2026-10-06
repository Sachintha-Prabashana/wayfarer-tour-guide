import React from 'react';
import type { TourPackage } from '@/types/tour';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { useCurrency } from '@/hooks/useCurrency';
import { Clock, Sparkles, CheckCircle, Calendar, X } from 'lucide-react';

interface TourLivePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  tour: TourPackage;
}

export const TourLivePreviewModal: React.FC<TourLivePreviewModalProps> = ({
  isOpen,
  onClose,
  tour,
}) => {
  const { formatPrice } = useCurrency();
  const days = tour.durationDays || 1;
  const nights = tour.durationNights ?? Math.max(0, days - 1);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0 bg-[#FAF8F5] text-[#1F1B26] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-[#1F1B26] text-white px-6 py-4 flex items-center justify-between shrink-0 border-b border-[#7C7296]/20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-[#C9A74D] uppercase tracking-widest font-outfit">
              Live Guest View Preview
            </span>
            <span className="text-slate-400 text-xs">•</span>
            <span className="text-slate-300 text-xs font-mono">{tour.id || 'new-package'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Guest View Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Hero Banner Section */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-21/9 bg-slate-900 border border-slate-200">
            {tour.image ? (
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover brightness-75"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-900 to-[#1F1B26]" />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#8069BF] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {tour.categoryLabel || tour.category}
                </span>
                {tour.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#C9A74D] text-[#1F1B26] text-[10px] font-black uppercase tracking-wider shadow-sm">
                    {tour.badge}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                  {tour.durationDays} Days / {nights} Nights
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black font-outfit tracking-tight leading-tight">
                {tour.title || 'Untitled Tour Package'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-2xl font-light">
                {tour.subtitle || tour.overview}
              </p>
            </div>
          </div>

          {/* Quick Bar Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Total Price</div>
              <div className="text-lg font-black text-[#1F1B26] font-outfit mt-0.5">
                {formatPrice(tour.priceUSD || tour.basePrice || 0)}
              </div>
              <div className="text-[10px] text-slate-500 font-semibold">
                (${tour.priceUSD || tour.basePrice || 0} USD / pax)
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Duration</div>
              <div className="text-sm font-black text-[#1F1B26] font-outfit mt-1 flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#8069BF]" />
                <span>
                  {tour.durationDays}D / {nights}N
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Destinations</div>
              <div className="text-sm font-bold text-[#1F1B26] font-outfit mt-1 truncate">
                {tour.destinations?.length || 0} Key Stops
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Vehicle Fleet</div>
              <div className="text-sm font-bold text-[#1F1B26] font-outfit mt-1 truncate">
                {tour.supportedVehicles?.join(', ') || 'Sedan, SUV, Van'}
              </div>
            </div>
          </div>

          {/* Highlights & Inclusions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Highlights */}
            {tour.highlights && tour.highlights.length > 0 && (
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#1F1B26] flex items-center gap-1.5 font-outfit">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A74D]" />
                  <span>Key Highlights</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {tour.highlights.slice(0, 5).map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#C9A74D] font-bold mt-0.5">•</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Inclusions */}
            {tour.included && tour.included.length > 0 && (
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 font-outfit">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>What's Included</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {tour.included.slice(0, 5).map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Itinerary Preview */}
          {tour.itinerary && tour.itinerary.length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#1F1B26] flex items-center gap-1.5 font-outfit">
                <Calendar className="w-3.5 h-3.5 text-[#8069BF]" />
                <span>Itinerary Timeline ({tour.itinerary.length} Days)</span>
              </h4>
              <div className="space-y-3">
                {tour.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-[#8069BF] font-outfit">
                        Day {day.day}: {day.title}
                      </span>
                      {day.driveInfo && (
                        <span className="text-[10px] text-slate-500">{day.driveInfo}</span>
                      )}
                    </div>
                    <p className="text-slate-600 line-clamp-2">{day.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium">
            Status:{' '}
            <strong className={tour.isPublished !== false ? 'text-emerald-600' : 'text-amber-600'}>
              {tour.isPublished !== false ? 'Published Live' : 'Draft (Unpublished)'}
            </strong>
          </div>
          <Button
            type="button"
            onClick={onClose}
            className="rounded-xl text-xs font-bold bg-[#8069BF] text-white"
          >
            Close Preview
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
