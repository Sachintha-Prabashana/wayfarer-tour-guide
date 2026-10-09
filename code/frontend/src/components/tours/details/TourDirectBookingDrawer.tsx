import React, { useState } from 'react';
import {
  ShieldCheck,
  Calendar,
  Users,
  Car,
  Hotel,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  ArrowRight,
  Plane,
  Sparkles,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import type { TourPackage } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';
import { useCreateBookingMutation } from '@/hooks/queries/useBookingsQuery';
import { toast } from 'sonner';

interface TourDirectBookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tour: TourPackage;
  bookingConfig: {
    startDate: string;
    endDate: string;
    adultsCount: number;
    childrenCount: number;
    hotelTier: 'luxury-5star' | 'premium-4star';
    vehicleChoice: 'kdh-van' | 'prado-suv';
    estimatedTotalUSD: number;
  };
}

export const TourDirectBookingDrawer: React.FC<TourDirectBookingDrawerProps> = ({
  isOpen,
  onClose,
  tour,
  bookingConfig,
}) => {
  const { formatPrice } = useCurrency();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCountry, setCustomerCountry] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingReference, setBookingReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const createBookingMutation = useCreateBookingMutation((data) => {
    setBookingReference(data.bookingReference);
    setIsSuccess(true);
    toast.success('Tour reservation confirmed successfully!');
  });

  const totalGuests = bookingConfig.adultsCount + bookingConfig.childrenCount;

  const handleCopy = () => {
    if (bookingReference) {
      navigator.clipboard.writeText(bookingReference);
      setCopied(true);
      toast.success('Booking Reference copied!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      toast.error('Please complete your name, email, and phone number.');
      return;
    }

    const payloadStartDate = bookingConfig.startDate
      ? new Date(bookingConfig.startDate).toISOString()
      : new Date().toISOString();
    const payloadEndDate = bookingConfig.endDate
      ? new Date(bookingConfig.endDate).toISOString()
      : undefined;

    const notesSummary = [
      `Hotel Standard: ${bookingConfig.hotelTier === 'luxury-5star' ? '5★ Luxury Boutique' : '4★ Premium Comfort'}`,
      `Vehicle: ${bookingConfig.vehicleChoice === 'prado-suv' ? 'Toyota Prado 4x4 SUV' : 'Toyota KDH Luxury Van'}`,
      customerCountry ? `Guest Country: ${customerCountry}` : null,
      specialNotes ? `Special Notes: ${specialNotes}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    createBookingMutation.mutate({
      bookingType: 'STANDARD_TOUR',
      tourId: Number(tour.id) || undefined,
      vehicleTypeId: bookingConfig.vehicleChoice === 'prado-suv' ? 2 : 1,
      startDate: payloadStartDate,
      endDate: payloadEndDate,
      adultsCount: bookingConfig.adultsCount,
      childrenCount: bookingConfig.childrenCount,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      pickupLocation: pickupLocation.trim() || undefined,
      specialNotes: notesSummary,
    });
  };

  const handleDrawerClose = (open: boolean) => {
    if (!open) {
      if (isSuccess) {
        setIsSuccess(false);
        setBookingReference(null);
      }
      onClose();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleDrawerClose}>
      <SheetContent
        side="right"
        className="flex flex-col p-0 w-full sm:max-w-lg md:max-w-xl border-l border-[#ede7f6] bg-white text-[#1c1924] shadow-2xl h-full"
      >
        {isSuccess && bookingReference ? (
          /* Success Screen in Drawer */
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 flex flex-col justify-center items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
                Reservation Confirmed
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#1c1924]">
                Your Journey Awaits!
              </h2>
              <p className="text-xs text-[#5d586c] leading-relaxed max-w-sm mx-auto">
                Thank you, <strong className="text-[#1c1924]">{customerName}</strong>. Your reservation for{' '}
                <strong className="text-[#1c1924]">{tour.title}</strong> has been received by our concierge dispatch team.
              </p>
            </div>

            {/* Reference Box */}
            <div className="p-4 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] inline-flex items-center gap-3 w-full max-w-sm justify-between">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                  Booking Reference
                </span>
                <span className="text-base font-mono font-extrabold text-[#1c1924]">
                  {bookingReference}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="p-2 rounded-xl bg-white border border-[#ede7f6] hover:bg-slate-50 transition cursor-pointer text-[#7a591e]"
                title="Copy Reference"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Trip Recap */}
            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#ece6d9] text-left text-xs space-y-2 w-full max-w-sm">
              <div className="flex justify-between text-slate-600">
                <span>Dates:</span>
                <span className="font-semibold text-[#1c1924]">
                  {bookingConfig.startDate} → {bookingConfig.endDate} ({tour.durationDays}D)
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Travelers:</span>
                <span className="font-semibold text-[#1c1924]">
                  {bookingConfig.adultsCount} Adult{bookingConfig.adultsCount > 1 ? 's' : ''}
                  {bookingConfig.childrenCount > 0 ? `, ${bookingConfig.childrenCount} Child` : ''}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Vehicle:</span>
                <span className="font-semibold text-[#1c1924]">
                  {bookingConfig.vehicleChoice === 'prado-suv' ? 'Toyota Prado 4x4' : 'Toyota KDH Van'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 pt-1 border-t border-[#ece6d9]">
                <span>Estimated Total:</span>
                <span className="font-extrabold text-[#ca9e48]">
                  {formatPrice(bookingConfig.estimatedTotalUSD)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleDrawerClose(false)}
              className="w-full max-w-sm py-3 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-extrabold transition shadow-md cursor-pointer"
            >
              Done / Return to Tour
            </button>
          </div>
        ) : (
          /* Main Drawer Content */
          <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
            {/* Drawer Header */}
            <SheetHeader className="p-5 sm:p-6 bg-[#faf7fc] border-b border-[#ede7f6] shrink-0 text-left space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#faf6eb] border border-[#f0e6cf] text-[10px] font-extrabold uppercase tracking-wider text-[#7a591e] w-fit">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Instant Predefined Tour Booking</span>
              </div>

              <SheetTitle className="text-base sm:text-lg font-serif font-bold text-[#1c1924] leading-snug">
                {tour.title}
              </SheetTitle>

              <SheetDescription className="text-xs text-[#5d586c] font-normal">
                Reserve your private chauffeured itinerary in seconds with no upfront deposit.
              </SheetDescription>

              {/* Selected Tour Configuration Pill Bar */}
              <div className="pt-1 flex flex-wrap items-center gap-1.5 text-xs">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#ede7f6] text-slate-700 font-medium text-[11px]">
                  <Calendar className="w-3 h-3 text-[#ca9e48]" />
                  <span>
                    {bookingConfig.startDate} ({tour.durationDays}D)
                  </span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#ede7f6] text-slate-700 font-medium text-[11px]">
                  <Users className="w-3 h-3 text-[#ca9e48]" />
                  <span>{totalGuests} Traveler{totalGuests > 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#ede7f6] text-slate-700 font-medium text-[11px]">
                  <Hotel className="w-3 h-3 text-[#ca9e48]" />
                  <span>
                    {bookingConfig.hotelTier === 'luxury-5star' ? '5★ Luxury' : '4★ Premium'}
                  </span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#ede7f6] text-slate-700 font-medium text-[11px]">
                  <Car className="w-3 h-3 text-[#ca9e48]" />
                  <span>
                    {bookingConfig.vehicleChoice === 'prado-suv' ? 'Prado 4x4' : 'KDH Van'}
                  </span>
                </div>
              </div>
            </SheetHeader>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7a591e] block">
                  Lead Guest Details
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. John Smith"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="john.smith@example.com"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+44 7123 456789"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      Country / Nationality
                    </label>
                    <input
                      type="text"
                      value={customerCountry}
                      onChange={(e) => setCustomerCountry(e.target.value)}
                      placeholder="e.g. United Kingdom"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7a591e] block">
                  Logistics & Preferences
                </span>

                <div>
                  <label className="text-xs font-bold text-[#1c1924] flex items-center gap-1 mb-1">
                    <Plane className="w-3.5 h-3.5 text-[#ca9e48]" />
                    <span>Pickup Location / Arrival Flight #</span>
                  </label>
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g. BIA Colombo Airport Flight UL504 or Hotel in Colombo"
                    className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Special Requests / Dietary Needs
                  </label>
                  <textarea
                    rows={2}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="Child seats, vegetarian/halal meals, anniversary requests, etc."
                    className="w-full px-3 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-medium text-[#1c1924] placeholder:text-slate-400 focus:ring-2 focus:ring-[#ca9e48] outline-none resize-none"
                  />
                </div>
              </div>

              {/* Package Summary Snapshot Card */}
              <div className="p-3.5 rounded-xl bg-[#faf6eb] border border-[#f0e6cf] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#7a591e] uppercase tracking-wider block">
                    Estimated Total ({totalGuests} guest{totalGuests > 1 ? 's' : ''})
                  </span>
                  <span className="text-lg font-serif font-extrabold text-[#1c1924]">
                    {formatPrice(bookingConfig.estimatedTotalUSD)}
                  </span>
                </div>
                <div className="text-right text-[11px] text-[#7a591e] font-medium">
                  Includes transfers, hotels & permits
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="p-4 sm:p-5 border-t border-[#ede7f6] bg-[#faf7fc] shrink-0 space-y-2">
              <button
                type="submit"
                disabled={createBookingMutation.isPending}
                className="w-full py-3 px-6 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {createBookingMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                <span>Confirm & Reserve Tour</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
                <Sparkles className="w-3 h-3 text-[#ca9e48] shrink-0" />
                <span>Zero obligation • Free cancellation up to 14 days before departure</span>
              </div>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
};
