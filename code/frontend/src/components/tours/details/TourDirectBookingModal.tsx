import React, { useState } from 'react';
import {
  X,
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
import type { TourPackage } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';
import { useCreateBookingMutation } from '@/hooks/queries/useBookingsQuery';
import { toast } from 'sonner';

interface TourDirectBookingModalProps {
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

export const TourDirectBookingModal: React.FC<TourDirectBookingModalProps> = ({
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

  if (!isOpen) return null;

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

  const handleModalClose = () => {
    if (isSuccess) {
      setIsSuccess(false);
      setBookingReference(null);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-xl my-6 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleModalClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition z-10 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess && bookingReference ? (
          /* Success Screen */
          <div className="p-6 sm:p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
                Reservation Confirmed
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1924]">
                Your Journey Awaits!
              </h2>
              <p className="text-xs sm:text-sm text-[#5d586c] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#1c1924]">{customerName}</strong>. Your private tour reservation for{' '}
                <strong className="text-[#1c1924]">{tour.title}</strong> has been received by our chauffeur concierge team.
              </p>
            </div>

            {/* Reference Card */}
            <div className="p-4 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] inline-flex items-center gap-3">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                  Booking Reference
                </span>
                <span className="text-base sm:text-lg font-mono font-extrabold text-[#1c1924]">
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
            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#ece6d9] text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between text-slate-600">
                <span>Dates:</span>
                <span className="font-semibold text-[#1c1924]">
                  {bookingConfig.startDate} → {bookingConfig.endDate} ({tour.durationDays} Days)
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Guests:</span>
                <span className="font-semibold text-[#1c1924]">
                  {bookingConfig.adultsCount} Adult{bookingConfig.adultsCount > 1 ? 's' : ''}
                  {bookingConfig.childrenCount > 0 ? `, ${bookingConfig.childrenCount} Child` : ''}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Estimated Total:</span>
                <span className="font-extrabold text-[#ca9e48]">
                  {formatPrice(bookingConfig.estimatedTotalUSD)}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleModalClose}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-extrabold transition shadow-md cursor-pointer"
              >
                Done / Return to Tour
              </button>
            </div>
          </div>
        ) : (
          /* Direct Booking Form */
          <div>
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-[#faf7fc] border-b border-[#ede7f6]">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#faf6eb] border border-[#f0e6cf] text-[10px] font-extrabold uppercase tracking-wider text-[#7a591e] mb-2">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Instant Predefined Tour Booking</span>
              </div>

              <h2 className="text-lg sm:text-xl font-serif font-bold text-[#1c1924] leading-snug">
                {tour.title}
              </h2>

              {/* Selected Tour Specs Pill Bar */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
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
                <div className="ml-auto flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#faf6eb] border border-[#f0e6cf] text-[#7a591e] font-extrabold text-xs">
                  <span>{formatPrice(bookingConfig.estimatedTotalUSD)}</span>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                    className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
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
                    className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+44 7123 456789"
                    className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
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
                    className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#1c1924] flex items-center gap-1 mb-1">
                  <Plane className="w-3.5 h-3.5 text-[#ca9e48]" />
                  <span>Pickup Location / Arrival Flight #</span>
                </label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="e.g. BIA Colombo Airport Flight UL504 / Hotel in Colombo"
                  className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1">
                  Special Requests / Dietary Preferences
                </label>
                <textarea
                  rows={2}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="Any dietary needs, child seat requirements, or anniversary celebrations..."
                  className="w-full px-3 py-2 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none resize-none"
                />
              </div>

              {/* Submit Action */}
              <div className="pt-3 border-t border-[#ede7f6] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Sparkles className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
                  <span>No upfront payment required to hold date</span>
                </div>

                <button
                  type="submit"
                  disabled={createBookingMutation.isPending}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-extrabold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {createBookingMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  <span>Confirm Reservation</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
