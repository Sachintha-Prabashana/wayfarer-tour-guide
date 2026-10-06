import React, { useState } from 'react';
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  ShieldCheck,
  User,
  Mail,
  Phone,
  FileText,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import { useItineraryStore } from '@/stores/itineraryStore';
import { useCreateBookingMutation } from '@/hooks/queries/useBookingsQuery';
import { toast } from 'sonner';

export const Step03YourDetails: React.FC = () => {
  const {
    contactInfo,
    updateContactInfo,
    setCurrentStep,
    selectedVehicle,
    selectedVehicleName,
    selectedVehicleTypeId,
    stops,
    startDate,
    endDate,
    pickupPoint,
    dropoffPoint,
    adultsCount,
    childrenCount,
    getCalculatedDays,
    getFormattedDateRange,
    resetCustomTour,
  } = useItineraryStore();

  const [submitted, setSubmitted] = useState(false);
  const [createdReference, setCreatedReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const createBookingMutation = useCreateBookingMutation((data) => {
    setCreatedReference(data.bookingReference);
    setSubmitted(true);
  });

  const days = getCalculatedDays();
  const dateRangeStr = getFormattedDateRange();

  const handleCopyReference = () => {
    if (createdReference) {
      navigator.clipboard.writeText(createdReference);
      setCopied(true);
      toast.success('Booking reference copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo.fullName || !contactInfo.email) {
      toast.error('Please fill in your name and email address.');
      return;
    }

    const payloadStartDate = startDate ? new Date(startDate).toISOString() : new Date().toISOString();
    const payloadEndDate = endDate ? new Date(endDate).toISOString() : undefined;

    createBookingMutation.mutate({
      bookingType: 'CUSTOM_TOUR',
      vehicleTypeId: selectedVehicleTypeId || 1,
      startDate: payloadStartDate,
      endDate: payloadEndDate,
      adultsCount,
      childrenCount,
      pickupLocation: pickupPoint || undefined,
      dropoffLocation: dropoffPoint || undefined,
      destinations: stops.map((s) => s.name),
      specialNotes: contactInfo.specialNotes || undefined,
      customerName: contactInfo.fullName,
      customerEmail: contactInfo.email,
      customerPhone: contactInfo.phone || undefined,
    });
  };

  if (submitted && createdReference) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#7C7296]/20 shadow-xl text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 flex items-center justify-center mx-auto text-4xl shadow-inner">
          <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
        </div>

        <div className="space-y-3 max-w-lg mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A74D]/15 text-[#96742a] text-xs font-extrabold uppercase tracking-widest border border-[#C9A74D]/30">
            <span>Reference #{createdReference}</span>
            <button
              type="button"
              onClick={handleCopyReference}
              className="p-1 hover:bg-[#C9A74D]/20 rounded-md transition cursor-pointer"
              title="Copy Reference"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <h2 className="text-3xl font-extrabold text-[#1F1B26] tracking-tight">
            Your Custom Journey Inquiry is Logged!
          </h2>
          <p className="text-xs text-[#79767D] leading-relaxed">
            Thank you, <span className="text-[#1F1B26] font-bold">{contactInfo.fullName}</span>! Our
            operations team in Colombo has received your custom tour itinerary. We are curating your
            private chauffeured route and will dispatch your itemized quote to{' '}
            <span className="text-[#8069BF] font-bold">{contactInfo.email}</span>.
          </p>
        </div>

        {/* Recap card */}
        <div className="p-5 rounded-2xl bg-[#F4F3F7] border border-[#7C7296]/20 max-w-md mx-auto text-left text-xs space-y-2 text-[#79767D]">
          <div className="flex justify-between border-b border-stone-200/60 pb-1.5">
            <span>Target Duration:</span>
            <span className="font-bold text-[#1F1B26]">{days} Days</span>
          </div>
          <div className="flex justify-between border-b border-stone-200/60 pb-1.5">
            <span>Travel Dates:</span>
            <span className="font-bold text-[#1F1B26]">{dateRangeStr}</span>
          </div>
          <div className="flex justify-between border-b border-stone-200/60 pb-1.5">
            <span>Party Size:</span>
            <span className="font-bold text-[#1F1B26]">
              {adultsCount} Adults, {childrenCount} Children
            </span>
          </div>
          <div className="flex justify-between border-b border-stone-200/60 pb-1.5">
            <span>Selected Fleet:</span>
            <span className="font-bold text-[#8069BF]">{selectedVehicleName || selectedVehicle}</span>
          </div>
          <div className="flex justify-between">
            <span>Selected Stops:</span>
            <span className="font-bold text-[#1F1B26]">{stops.length} Destinations</span>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              setSubmitted(false);
              setCreatedReference(null);
              resetCustomTour();
            }}
            className="px-8 py-3.5 rounded-2xl bg-[#8069BF] hover:bg-[#6752A5] text-white text-xs font-extrabold uppercase tracking-wider shadow-md transition cursor-pointer"
          >
            Design Another Tour
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Main Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#7C7296]/20 shadow-md space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1F1B26] tracking-tight">
              Step 03: Your Details
            </h2>
            <p className="text-xs text-[#79767D] mt-1">
              Provide your contact details so our bespoke travel concierge can finalize your private
              route and dispatch pricing.
            </p>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center px-3 py-1 rounded-full bg-[#8069BF]/15 text-[#8069BF] border border-[#8069BF]/30 text-[10px] font-bold uppercase tracking-wider">
            FINAL STEP
          </span>
        </div>

        {/* Contact Fields */}
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={contactInfo.fullName}
                  onChange={(e) => updateContactInfo({ fullName: e.target.value })}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
                />
                <User className="w-4 h-4 text-[#7C7296] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
                Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="e.g. sarah@example.com"
                  value={contactInfo.email}
                  onChange={(e) => updateContactInfo({ email: e.target.value })}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
                />
                <Mail className="w-4 h-4 text-[#7C7296] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* WhatsApp / Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
              WhatsApp / Mobile Contact Number (with country code)
            </label>
            <div className="relative">
              <input
                type="tel"
                placeholder="e.g. +94 77 123 4567 or +44 7911 123456"
                value={contactInfo.phone}
                onChange={(e) => updateContactInfo({ phone: e.target.value })}
                className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
              />
              <Phone className="w-4 h-4 text-[#7C7296] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Special Requests / Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
              Special Preferences & Notes
            </label>
            <div className="relative">
              <textarea
                rows={4}
                placeholder="e.g. We wish to include a private tea tasting session in Ella, sunrise safari in Yala, and boutique villa stays..."
                value={contactInfo.specialNotes}
                onChange={(e) => updateContactInfo({ specialNotes: e.target.value })}
                className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl p-4 text-xs font-semibold text-[#1F1B26] placeholder-[#79767D] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
              />
              <FileText className="w-4 h-4 text-[#7C7296] absolute right-4 top-4" />
            </div>
          </div>
        </div>

        {/* Step Navigation Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-100">
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            disabled={createBookingMutation.isPending}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#F4F3F7] border border-[#7C7296]/30 text-[#1F1B26] hover:bg-[#7C7296] hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Destinations & Vehicle</span>
          </button>

          <button
            type="submit"
            disabled={createBookingMutation.isPending}
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-[#8069BF] hover:bg-[#6752A5] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-[#8069BF]/30 hover:scale-[1.01] transition duration-200 cursor-pointer disabled:opacity-60"
          >
            {createBookingMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting to Operations...</span>
              </>
            ) : (
              <>
                <span>Submit Custom Itinerary Request</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Trust Note */}
        <div className="flex items-center justify-center gap-2 text-center text-xs text-[#79767D] pt-1">
          <ShieldCheck className="w-4 h-4 text-[#C9A74D]" />
          <span>100% Free Consultation • No Hidden Fees • Personal Concierge Assigned</span>
        </div>
      </div>
    </form>
  );
};
