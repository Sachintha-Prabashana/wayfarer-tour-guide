import React, { useState } from 'react';
import {
  Calendar,
  Users,
  Hotel,
  Car,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Sparkles,
  MessageCircleQuestion,
} from 'lucide-react';
import type { TourPackage } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';
import { useCalculateQuoteQuery } from '@/hooks/queries/usePricingQuery';
import { InquiryModal } from '@/components/inquiry/InquiryModal';
import { TourDirectBookingDrawer } from './TourDirectBookingDrawer';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { buildWhatsAppInquiryUrl } from '@/utils/whatsapp';

interface TourBookingWidgetProps {
  tour: TourPackage;
}

export const TourBookingWidget: React.FC<TourBookingWidgetProps> = ({ tour }) => {
  const { formatPrice } = useCurrency();
  const { data: publicSettings } = usePublicSettingsQuery();
  const adminPhone = publicSettings?.agencyProfile?.whatsappNumber || '+94 77 123 4567';

  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isDirectBookingModalOpen, setIsDirectBookingModalOpen] = useState(false);

  // Dynamic booking state
  const [startDate, setStartDate] = useState<string>('2026-10-15');
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [hotelTier, setHotelTier] = useState<'luxury-5star' | 'premium-4star'>('luxury-5star');
  const [vehicleChoice, setVehicleChoice] = useState<'kdh-van' | 'prado-suv'>('kdh-van');

  // Calculate End Date
  const calculateEndDate = (startStr: string, days: number): string => {
    if (!startStr) return '';
    const start = new Date(startStr);
    start.setDate(start.getDate() + days - 1);
    return start.toISOString().split('T')[0];
  };

  const endDate = calculateEndDate(startDate, tour.durationDays || 1);

  // Server-Authoritative Quote Query
  const tourNumericId = tour.id ? Number(tour.id) : 1;
  const { data: serverQuote } = useCalculateQuoteQuery({
    bookingType: 'STANDARD_TOUR',
    tourId: tourNumericId,
    vehicleTypeId: 1,
    startDate,
    endDate,
    adultsCount,
    childrenCount,
    hotelTier,
    vehicleChoice,
  });

  // Dynamic Calculation fallback / server value
  const rawPrice = Number(tour.basePrice ?? tour.priceUSD ?? 700);
  const basePricePerPerson =
    hotelTier === 'luxury-5star' ? rawPrice : Math.round(rawPrice * 0.85);
  const vehicleUpgradePerPerson = vehicleChoice === 'prado-suv' ? 85 : 0;
  const totalPricePerPersonUSD = basePricePerPerson + vehicleUpgradePerPerson;
  const totalTravelers = adultsCount + childrenCount;
  const grandTotalUSD =
    serverQuote?.breakdown?.grandTotalUSD ??
    (totalPricePerPersonUSD * adultsCount +
      (childrenCount > 0 ? Math.round(totalPricePerPersonUSD * 0.6) * childrenCount : 0));

  const handleBookNow = () => {
    setIsDirectBookingModalOpen(true);
  };

  return (
    <>
      <div className="sticky top-24 space-y-4">
        <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#ece6d9] shadow-xl space-y-6">
          {/* Header Pricing */}
          <div className="border-b border-slate-100 pb-5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Starting From per person
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#C9A74D]/15 text-[#9e7d2e]">
                Best Price Guarantee
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#1F1B26] tracking-tight">
                {formatPrice(totalPricePerPersonUSD)}
              </span>
              <span className="text-xs text-slate-500 font-normal">/ guest</span>
            </div>
          </div>

          {/* Date Picker Section */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Select Departure Date</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Start Date</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#e8e2d5] text-xs font-semibold text-[#1F1B26] bg-[#faf8f5] focus:outline-none focus:border-[#1c3829]"
                />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">
                  End Date ({tour.durationDays} Days)
                </span>
                <input
                  type="date"
                  value={endDate}
                  disabled
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 bg-slate-100 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Party Counter */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Travel Party</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Adults (12+ yrs)</span>
                <select
                  value={adultsCount}
                  onChange={(e) => setAdultsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#e8e2d5] text-xs font-semibold text-[#1F1B26] bg-[#faf8f5] focus:outline-none focus:border-[#1c3829]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} Adult{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block mb-1">Children (2-11 yrs)</span>
                <select
                  value={childrenCount}
                  onChange={(e) => setChildrenCount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-[#e8e2d5] text-xs font-semibold text-[#1F1B26] bg-[#faf8f5] focus:outline-none focus:border-[#1c3829]"
                >
                  {[0, 1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} Child{num !== 1 ? 'ren' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Hotel Accommodation Tier */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Hotel className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Accommodation Standard</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHotelTier('luxury-5star')}
                className={`p-2.5 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
                  hotelTier === 'luxury-5star'
                    ? 'border-[#1c1924] bg-[#faf6eb] text-[#7a591e]'
                    : 'border-[#ede7f6] text-[#5d586c] hover:border-[#ca9e48]'
                }`}
              >
                <div>5★ Luxury Boutique</div>
                <div className="text-[10px] text-slate-500 font-normal">Heritance / 98 Acres</div>
              </button>

              <button
                type="button"
                onClick={() => setHotelTier('premium-4star')}
                className={`p-2.5 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
                  hotelTier === 'premium-4star'
                    ? 'border-[#1c1924] bg-[#faf6eb] text-[#7a591e]'
                    : 'border-[#ede7f6] text-[#5d586c] hover:border-[#ca9e48]'
                }`}
              >
                <div>4★ Premium Comfort</div>
                <div className="text-[10px] text-slate-500 font-normal">Save ~15%</div>
              </button>
            </div>
          </div>

          {/* Vehicle Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Private Chauffeured Fleet</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setVehicleChoice('kdh-van')}
                className={`p-2 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
                  vehicleChoice === 'kdh-van'
                    ? 'border-[#1c1924] bg-[#faf6eb] text-[#7a591e]'
                    : 'border-[#ede7f6] text-[#5d586c] hover:border-[#ca9e48]'
                }`}
              >
                <div>Toyota KDH Van</div>
                <div className="text-[10px] text-slate-500 font-normal">Included</div>
              </button>

              <button
                type="button"
                onClick={() => setVehicleChoice('prado-suv')}
                className={`p-2 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${
                  vehicleChoice === 'prado-suv'
                    ? 'border-[#1c1924] bg-[#faf6eb] text-[#7a591e]'
                    : 'border-[#ede7f6] text-[#5d586c] hover:border-[#ca9e48]'
                }`}
              >
                <div>Prado 4x4 SUV</div>
                <div className="text-[10px] text-slate-500 font-normal">+$85 / guest</div>
              </button>
            </div>
          </div>

          {/* Dynamic Estimated Total Summary */}
          <div className="pt-4 border-t border-[#ede7f6] space-y-2 bg-[#faf7fc] p-4 rounded-2xl border">
            <div className="flex justify-between text-xs text-slate-600">
              <span>
                Estimated Package Total ({totalTravelers} guest{totalTravelers > 1 ? 's' : ''}):
              </span>
              <span className="font-extrabold text-[#1F1B26] text-lg">
                {formatPrice(grandTotalUSD)}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-light">
              Includes all private vehicle transfers, hotels, meals & entry permits specified.
            </p>
          </div>

          {/* Primary CTA Buttons */}
          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={handleBookNow}
              className="w-full py-3 px-5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Reserve & Book Tour</span>
              <ArrowRight className="w-4 h-4 text-[#1c1924]" />
            </button>

            <button
              type="button"
              onClick={() => setIsInquiryModalOpen(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#1c1924] hover:bg-black text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-xs"
            >
              <MessageCircleQuestion className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Ask a Specialist / Send Inquiry</span>
            </button>

            <a
              href={buildWhatsAppInquiryUrl(adminPhone, {
                type: 'tour',
                tourId: tour.id,
                tourTitle: tour.title,
                durationDays: tour.durationDays,
                basePrice: tour.basePrice || tour.priceUSD,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#faf7fc] hover:bg-white text-[#1c1924] border border-[#ede7f6] text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Inquire via WhatsApp Concierge</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="pt-2 border-t border-[#ede7f6] space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Free cancellation up to 14 days before departure</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#ca9e48] shrink-0" />
              <span>100% Tailorable to your dates & preferences</span>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Tour Booking Slide-over Drawer */}
      <TourDirectBookingDrawer
        isOpen={isDirectBookingModalOpen}
        onClose={() => setIsDirectBookingModalOpen(false)}
        tour={tour}
        bookingConfig={{
          startDate,
          endDate,
          adultsCount,
          childrenCount,
          hotelTier,
          vehicleChoice,
          estimatedTotalUSD: grandTotalUSD,
        }}
      />

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        tourId={String(tour.id)}
        tourTitle={tour.title}
      />
    </>
  );
};
