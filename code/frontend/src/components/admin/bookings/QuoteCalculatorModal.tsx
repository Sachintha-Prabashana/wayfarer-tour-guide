import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import {
  Calculator,
  Car,
  Percent,
  Sparkles,
  Send,
} from 'lucide-react';
import type { BookingItem } from '@/types/booking';
import { useCurrency } from '@/hooks/useCurrency';
import { useQuoteBookingMutation } from '@/hooks/queries/useBookingsQuery';
import { useAllSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { toast } from 'sonner';

interface QuoteCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingItem | null;
  onQuoteSuccess?: () => void;
}

interface QuoteCalculatorFormProps {
  booking: BookingItem;
  onClose: () => void;
  onQuoteSuccess?: () => void;
}

const QuoteCalculatorForm: React.FC<QuoteCalculatorFormProps> = ({
  booking,
  onClose,
  onQuoteSuccess,
}) => {
  const { formatPrice } = useCurrency();
  const { data: systemSettings } = useAllSettingsQuery();
  const quoteMutation = useQuoteBookingMutation(() => {
    onQuoteSuccess?.();
    onClose();
  });

  const configuredDeposit = systemSettings?.booking_policies?.depositPercentage ?? 30;

  const durationDays = Math.max(1, booking.durationDays || 1);
  const nights = Math.max(0, durationDays - 1);
  const adults = booking.adultsCount || 1;
  const children = booking.childrenCount || 0;
  const totalGuests = adults + children;
  const roomsRequired = Math.max(1, Math.ceil(adults / 2));

  // Base state fields (in USD)
  const [vehicleDailyRate, setVehicleDailyRate] = useState<number>(55);
  const [chauffeurDailyRate, setChauffeurDailyRate] = useState<number>(15);
  const [includeGuide, setIncludeGuide] = useState<boolean>(!!booking.assignedGuide);
  const [guideDailyRate, setGuideDailyRate] = useState<number>(35);
  const [includeHotel, setIncludeHotel] = useState<boolean>(!!booking.hotelTier);
  const [hotelNightlyRatePerRoom, setHotelNightlyRatePerRoom] = useState<number>(
    booking.hotelTier === 'luxury-5star'
      ? 180
      : booking.hotelTier === 'premium-4star'
        ? 110
        : booking.hotelTier === 'boutique_heritage'
          ? 140
          : 70,
  );
  const [fuelAndTolls, setFuelAndTolls] = useState<number>(Math.round(durationDays * 25));
  const [activitiesAndTickets, setActivitiesAndTickets] = useState<number>(
    booking.destinationsList ? booking.destinationsList.length * 20 * totalGuests : 0,
  );
  const [markupPercent, setMarkupPercent] = useState<number>(18);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [customDepositPercent, setCustomDepositPercent] = useState<number | null>(null);
  const depositPercent = customDepositPercent ?? configuredDeposit;
  const [quoteNotes, setQuoteNotes] = useState<string>(
    booking.quotedPriceUSD && booking.quotedPriceUSD > 0 && booking.quoteNotes
      ? booking.quoteNotes
      : `Includes private air-conditioned vehicle, dedicated English-speaking chauffeur, all highway tolls & fuel. ${configuredDeposit}% advance deposit confirms booking.`,
  );

  // Derived Calculations
  const vehicleTotal = vehicleDailyRate * durationDays;
  const chauffeurTotal = chauffeurDailyRate * durationDays;
  const guideTotal = includeGuide ? guideDailyRate * durationDays : 0;
  const hotelTotal = includeHotel ? hotelNightlyRatePerRoom * roomsRequired * (nights || 1) : 0;
  const directCostsSubtotal =
    vehicleTotal + chauffeurTotal + guideTotal + hotelTotal + (fuelAndTolls || 0) + (activitiesAndTickets || 0);

  const markupAmount = Math.round(directCostsSubtotal * (markupPercent / 100));
  const totalQuotedAmount = Math.max(0, Math.round(directCostsSubtotal + markupAmount - (discountAmount || 0)));
  const depositRequired = Math.round(totalQuotedAmount * (depositPercent / 100));
  const balanceRemaining = totalQuotedAmount - depositRequired;

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalQuotedAmount <= 0) {
      toast.error('Quoted total must be greater than 0.');
      return;
    }

    quoteMutation.mutate({
      id: Number(booking.id),
      payload: {
        quotedAmount: totalQuotedAmount,
        quoteNotes: `${quoteNotes.trim()} [Deposit Required: $${depositRequired} USD (${depositPercent}%)]`,
      },
    });
  };

  return (
    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-[#FAF9FC] rounded-3xl border border-slate-200 shadow-2xl">
      <DialogHeader className="p-6 pb-4 bg-white border-b border-slate-200/80 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge className="bg-[#8069BF] hover:bg-[#8069BF] text-white text-[10px] font-bold">
                {booking.referenceId}
              </Badge>
              <span className="text-xs text-slate-500 font-medium capitalize">
                {booking.type.replace('_', ' ')}
              </span>
            </div>
            <DialogTitle className="text-xl font-black text-[#1F1B26] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#8069BF]" />
              <span>Custom Tour Pricing Engine</span>
            </DialogTitle>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-slate-400 font-semibold block uppercase">Itinerary Scope</span>
            <span className="text-xs font-bold text-[#1F1B26]">
              {durationDays} Days / {nights} Nights • {totalGuests} Guests
            </span>
          </div>
        </div>
        <DialogDescription className="text-xs text-slate-500">
          Calculate structured line-item costs, operating margin, and generate formal quote for {booking.customerName}.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSendQuote} className="p-6 space-y-6">
        {/* 1. Direct Cost Line Items */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="flex items-center gap-2">
              <Car className="w-4 h-4 text-[#8069BF]" />
              <span>1. Transport & Fleet Operations</span>
            </span>
            <span className="text-xs font-extrabold text-[#8069BF]">
              ${vehicleTotal + chauffeurTotal + fuelAndTolls + activitiesAndTickets} USD
            </span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Vehicle Daily Rate ($/day)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <Input
                  type="number"
                  min="0"
                  value={vehicleDailyRate}
                  onChange={(e) => setVehicleDailyRate(Number(e.target.value) || 0)}
                  className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                />
              </div>
              <span className="text-[10px] text-slate-400">
                {durationDays} days = ${vehicleTotal}
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Chauffeur Allowance ($/day)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <Input
                  type="number"
                  min="0"
                  value={chauffeurDailyRate}
                  onChange={(e) => setChauffeurDailyRate(Number(e.target.value) || 0)}
                  className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                />
              </div>
              <span className="text-[10px] text-slate-400">Food/Stay allowance = ${chauffeurTotal}</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Fuel & Toll Estimates ($)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <Input
                  type="number"
                  min="0"
                  value={fuelAndTolls}
                  onChange={(e) => setFuelAndTolls(Number(e.target.value) || 0)}
                  className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                />
              </div>
              <span className="text-[10px] text-slate-400">Expressway & transit fuel</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Activities & Tickets ($)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <Input
                  type="number"
                  min="0"
                  value={activitiesAndTickets}
                  onChange={(e) => setActivitiesAndTickets(Number(e.target.value) || 0)}
                  className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                />
              </div>
              <span className="text-[10px] text-slate-400">
                {booking.destinationsList?.length || 0} stops × {totalGuests} guests
              </span>
            </div>
          </div>
        </div>

        {/* 2. Optional Hotel & Guide Line Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Guide Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGuide}
                  onChange={(e) => setIncludeGuide(e.target.checked)}
                  className="rounded text-[#8069BF] focus:ring-[#8069BF]"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F1B26]">
                  SLTDA Tour Guide
                </span>
              </label>
              {includeGuide && (
                <span className="text-xs font-extrabold text-emerald-600">${guideTotal} USD</span>
              )}
            </div>

            {includeGuide ? (
              <div className="space-y-2 text-xs">
                <label className="text-[11px] font-semibold text-slate-600 block">
                  Guide Daily Fee ($/day)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                  <Input
                    type="number"
                    min="0"
                    value={guideDailyRate}
                    onChange={(e) => setGuideDailyRate(Number(e.target.value) || 0)}
                    className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  {durationDays} days @ ${guideDailyRate}/d = ${guideTotal}
                </span>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-2">
                No dedicated guide selected (Driver-only tour).
              </p>
            )}
          </div>

          {/* Hotel Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeHotel}
                  onChange={(e) => setIncludeHotel(e.target.checked)}
                  className="rounded text-[#8069BF] focus:ring-[#8069BF]"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F1B26]">
                  Hotel Accommodation
                </span>
              </label>
              {includeHotel && (
                <span className="text-xs font-extrabold text-[#C9A74D]">${hotelTotal} USD</span>
              )}
            </div>

            {includeHotel ? (
              <div className="space-y-2 text-xs">
                <label className="text-[11px] font-semibold text-slate-600 block">
                  Rate per Room / Night ($)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                  <Input
                    type="number"
                    min="0"
                    value={hotelNightlyRatePerRoom}
                    onChange={(e) => setHotelNightlyRatePerRoom(Number(e.target.value) || 0)}
                    className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  {roomsRequired} room(s) × {nights || 1} nights = ${hotelTotal}
                </span>
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic py-2">
                Accommodation not included in quote.
              </p>
            )}
          </div>
        </div>

        {/* 3. Margins, Discounts & Deposit Settings */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
            <Percent className="w-4 h-4 text-[#8069BF]" />
            <span>3. Commercial Margin & Advance Deposit Tier</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Profit Margin Markup (%)
              </label>
              <div className="relative">
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={markupPercent}
                  onChange={(e) => setMarkupPercent(Number(e.target.value) || 0)}
                  className="h-9 text-xs font-bold bg-[#FAF8F5]"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 font-bold">%</span>
              </div>
              <span className="text-[10px] text-slate-400">+${markupAmount} USD margin</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Promotional Discount ($)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <Input
                  type="number"
                  min="0"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                  className="pl-7 h-9 text-xs font-bold bg-[#FAF8F5]"
                />
              </div>
              <span className="text-[10px] text-slate-400">Direct deduction</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 block">
                Advance Deposit Tier (%)
              </label>
              <div className="relative">
                <Input
                  type="number"
                  min="10"
                  max="100"
                  value={depositPercent}
                  onChange={(e) => setCustomDepositPercent(Number(e.target.value) || 0)}
                  className="h-9 text-xs font-bold bg-[#FAF8F5]"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 font-bold">%</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-semibold">
                Required: ${depositRequired} USD
              </span>
            </div>
          </div>

          {/* Notes to Customer */}
          <div className="space-y-1.5 pt-2">
            <label className="text-[11px] font-semibold text-slate-600 block">
              Quote Notes & Inclusions (Visible to Customer)
            </label>
            <textarea
              rows={2}
              value={quoteNotes}
              onChange={(e) => setQuoteNotes(e.target.value)}
              placeholder="Details of vehicle model, fuel inclusions, payment terms..."
              className="w-full rounded-xl border border-slate-200 bg-[#FAF8F5] p-2.5 text-xs text-[#1F1B26] focus:outline-none focus:ring-2 focus:ring-[#8069BF]"
            />
          </div>
        </div>

        {/* 4. Financial Summary Card */}
        <div className="bg-[#1F1B26] text-white rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold tracking-widest text-[#C9A74D] uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C9A74D]" />
              <span>Executive Pricing Summary</span>
            </span>
            <span className="text-xs text-slate-400">
              Direct Cost: ${directCostsSubtotal} USD
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                Final Package Quote
              </span>
              <div className="text-2xl font-black text-white">
                ${totalQuotedAmount} <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <div className="text-[11px] text-[#C9A74D] font-semibold mt-0.5">
                ≈ {formatPrice(totalQuotedAmount)}
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-emerald-500/20">
              <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">
                Deposit to Confirm ({depositPercent}%)
              </span>
              <div className="text-2xl font-black text-emerald-400">
                ${depositRequired} <span className="text-xs font-normal text-emerald-300">USD</span>
              </div>
              <div className="text-[11px] text-emerald-200 font-semibold mt-0.5">
                Locks fleet & driver
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                Balance on Arrival
              </span>
              <div className="text-2xl font-black text-slate-200">
                ${balanceRemaining} <span className="text-xs font-normal text-slate-400">USD</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Settled upon check-in
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="pt-2 flex items-center justify-between gap-3">
          <AdminButton
            type="button"
            variant="outline"
            onClick={onClose}
            className="rounded-xl text-xs h-10 px-5"
          >
            Cancel
          </AdminButton>
          <AdminButton
            type="submit"
            disabled={quoteMutation.isPending || totalQuotedAmount <= 0}
            isLoading={quoteMutation.isPending}
            icon={!quoteMutation.isPending ? <Send className="w-4 h-4" /> : undefined}
            className="rounded-xl text-xs font-bold h-10 px-6 bg-[#8069BF] hover:bg-[#6c55aa] text-white shadow-lg shadow-[#8069BF]/25 cursor-pointer"
          >
            Send Formal Quote (${totalQuotedAmount} USD)
          </AdminButton>
        </DialogFooter>
      </form>
    </DialogContent>
  );
};

export const QuoteCalculatorModal: React.FC<QuoteCalculatorModalProps> = ({
  isOpen,
  onClose,
  booking,
  onQuoteSuccess,
}) => {
  if (!isOpen || !booking) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <QuoteCalculatorForm
        key={booking.id}
        booking={booking}
        onClose={onClose}
        onQuoteSuccess={onQuoteSuccess}
      />
    </Dialog>
  );
};
