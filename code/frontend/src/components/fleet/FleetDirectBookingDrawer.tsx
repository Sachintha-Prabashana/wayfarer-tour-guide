import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  MapPin,
  CheckCircle2,
  Check,
  Copy,
  Loader2,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { useCurrency } from '@/hooks/useCurrency';
import { useCreateBookingMutation } from '@/hooks/queries/useBookingsQuery';
import { useCalculateQuoteQuery } from '@/hooks/queries/usePricingQuery';
import { toast } from 'sonner';
import type { FleetVehiclePresentation } from '@/types/fleet';

interface FleetDirectBookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: FleetVehiclePresentation;
  bookingConfig: {
    charterType: 'multi-day' | 'airport';
    startDate: string;
    endDate: string;
    daysCount: number;
    pickupLocation: string;
    dropoffLocation?: string;
    childSeatAddon: boolean;
    estimatedTotalUSD: number;
  };
}

export const FleetDirectBookingDrawer: React.FC<FleetDirectBookingDrawerProps> = ({
  isOpen,
  onClose,
  vehicle,
  bookingConfig,
}) => {
  const { formatPrice } = useCurrency();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCountry, setCustomerCountry] = useState('');
  const [pickupLocation, setPickupLocation] = useState(bookingConfig.pickupLocation || '');
  const [dropoffLocation, setDropoffLocation] = useState(bookingConfig.dropoffLocation || '');
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [specialNotes, setSpecialNotes] = useState('');

  // Live Server Quote
  const { data: serverQuote } = useCalculateQuoteQuery({
    bookingType: 'VEHICLE_ONLY',
    vehicleTypeId: vehicle.dbId,
    startDate: bookingConfig.startDate,
    endDate: bookingConfig.endDate,
    adultsCount,
    childrenCount,
    addons: bookingConfig.childSeatAddon ? [{ code: 'CHILD_SEAT_ISOFIX', quantity: 1 }] : [],
  });

  const effectiveTotalUSD = serverQuote?.breakdown?.grandTotalUSD ?? bookingConfig.estimatedTotalUSD;

  // Confirmation state
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingReference, setBookingReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const createBookingMutation = useCreateBookingMutation((data) => {
    setBookingReference(data.bookingReference);
    setIsSuccess(true);
    toast.success('Chauffeur vehicle reservation received successfully!');
  });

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
      toast.error('Please provide your name, email, and contact number.');
      return;
    }
    if (!pickupLocation.trim()) {
      toast.error('Please specify a pickup location.');
      return;
    }

    const payloadStartDate = new Date(bookingConfig.startDate).toISOString();
    const payloadEndDate = bookingConfig.endDate
      ? new Date(bookingConfig.endDate).toISOString()
      : undefined;

    const notesSummary = [
      `Service: ${bookingConfig.charterType === 'multi-day' ? 'Multi-Day Island Charter' : 'Airport / Point-to-Point'}`,
      `Vehicle: ${vehicle.name} (${vehicle.model})`,
      `Estimated Days: ${bookingConfig.daysCount}`,
      bookingConfig.childSeatAddon ? 'Add-on: ISOFIX Child Safety Seat Requested' : null,
      customerCountry ? `Guest Country: ${customerCountry}` : null,
      specialNotes ? `Notes: ${specialNotes}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    createBookingMutation.mutate({
      bookingType: 'VEHICLE_ONLY',
      vehicleTypeId: vehicle.dbId,
      startDate: payloadStartDate,
      endDate: payloadEndDate,
      pickupLocation: pickupLocation.trim(),
      dropoffLocation: dropoffLocation.trim() || pickupLocation.trim(),
      adultsCount,
      childrenCount,
      specialNotes: notesSummary,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
    });
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setBookingReference(null);
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && handleResetAndClose()}>
      <SheetContent side="right" className="w-full sm:max-w-xl p-0 overflow-y-auto bg-[#faf7fc]">
        {/* Header */}
        <SheetHeader className="p-6 bg-white border-b border-[#ede7f6] sticky top-0 z-10">
          <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#7a591e]">
            <Sparkles className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>Private Chauffeur Charter Reservation</span>
          </div>
          <SheetTitle className="text-2xl font-serif font-bold text-[#1c1924]">
            {isSuccess ? 'Reservation Received' : `Reserve ${vehicle.name}`}
          </SheetTitle>
          <SheetDescription className="text-xs text-[#5d586c]">
            {isSuccess
              ? 'Our concierge desk has received your request and will confirm chauffeur dispatch.'
              : 'Direct reservation with English-speaking chauffeur, fuel & passenger insurance.'}
          </SheetDescription>
        </SheetHeader>

        {isSuccess ? (
          /* Success Screen */
          <div className="p-6 space-y-6 text-center">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#1c1924]">Chauffeur Request Submitted</h3>
              <p className="text-xs text-[#5d586c] max-w-sm mx-auto leading-relaxed">
                Your private charter reservation has been submitted. A travel specialist will verify driver availability and contact you shortly.
              </p>
            </div>

            {/* Reference Badge */}
            <div className="p-4 bg-white rounded-2xl border border-[#ede7f6] shadow-xs space-y-2 max-w-sm mx-auto">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7a591e]">
                Your Booking Reference
              </span>
              <div className="flex items-center justify-center gap-2 font-mono text-lg font-black text-[#1c1924]">
                <span>{bookingReference}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition cursor-pointer"
                  title={copied ? 'Copied!' : 'Copy Reference'}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3.5 px-4 rounded-xl bg-[#1c1924] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition shadow-md cursor-pointer"
            >
              Done & Return to Fleet
            </button>
          </div>
        ) : (
          /* Form Content */
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Vehicle & Price Summary Card */}
            <div className="bg-white rounded-2xl p-4 border border-[#ede7f6] flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-100"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#1c1924]">{vehicle.name}</h4>
                  <p className="text-[11px] text-[#5d586c]">
                    {bookingConfig.daysCount} {bookingConfig.daysCount === 1 ? 'Day' : 'Days'} ({bookingConfig.startDate} to {bookingConfig.endDate})
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#7a591e] font-bold block">Estimated Total</span>
                <span className="text-base font-black text-[#1c1924]">
                  {formatPrice(effectiveTotalUSD)}
                </span>
              </div>
            </div>

            {/* Pickup & Dropoff Inputs */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-[#7a591e] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ca9e48]" />
                <span>Pickup & Dropoff Locations</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Pickup Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g. CMB Airport / Colombo Hotel"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Dropoff Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    placeholder="e.g. Kandy / Galle / Airport"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* Passenger Count */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-[#7a591e] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#ca9e48]" />
                <span>Passenger Count</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center justify-between p-3 rounded-xl border border-[#ede7f6] bg-white shadow-2xs">
                  <div>
                    <span className="text-xs font-bold text-[#1c1924] block">Adults</span>
                    <span className="text-[10px] text-[#79767d]">Age 12+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAdultsCount(Math.max(1, adultsCount - 1))}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1c1924] font-black text-sm flex items-center justify-center transition cursor-pointer border border-slate-200"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-[#1c1924] min-w-4 text-center">{adultsCount}</span>
                    <button
                      type="button"
                      onClick={() => setAdultsCount(adultsCount + 1)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1c1924] font-black text-sm flex items-center justify-center transition cursor-pointer border border-slate-200"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl border border-[#ede7f6] bg-white shadow-2xs">
                  <div>
                    <span className="text-xs font-bold text-[#1c1924] block">Children</span>
                    <span className="text-[10px] text-[#79767d]">Age 0-11</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1c1924] font-black text-sm flex items-center justify-center transition cursor-pointer border border-slate-200"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-[#1c1924] min-w-4 text-center">{childrenCount}</span>
                    <button
                      type="button"
                      onClick={() => setChildrenCount(childrenCount + 1)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#1c1924] font-black text-sm flex items-center justify-center transition cursor-pointer border border-slate-200"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Guest Contact Details */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-[#7a591e] flex items-center gap-1.5">
                <UserIcon className="w-3.5 h-3.5 text-[#ca9e48]" />
                <span>Your Contact Details</span>
              </label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Smith"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john.smith@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#1c1924] block mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+44 7123 456789"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Country of Residence (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. United Kingdom, Australia, Germany"
                    value={customerCountry}
                    onChange={(e) => setCustomerCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-semibold text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#1c1924] block mb-1">
                    Special Requests / Flight Number / Route Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Special requests, flight number, route notes, or child seat requirements..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-white text-xs font-medium text-[#1c1924] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ca9e48] transition shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* Inclusions Guarantee */}
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero Hidden Fees Guarantee</span>
              </div>
              <p className="text-emerald-700 leading-relaxed">
                Includes dedicated English-speaking chauffeur, fuel, expressway tolls, driver meals/lodging allowance, and comprehensive passenger insurance.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={createBookingMutation.isPending}
              className="w-full py-4 px-6 rounded-2xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] font-extrabold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {createBookingMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Reservation...</span>
                </>
              ) : (
                <span>Confirm Chauffeur Reservation</span>
              )}
            </button>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
};
