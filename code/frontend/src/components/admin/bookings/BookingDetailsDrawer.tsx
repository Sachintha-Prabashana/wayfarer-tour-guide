import React, { useState } from 'react';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '@/components/ui/Sheet';
import { Badge } from '@/components/ui/Badge';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { BookingStatusBadge } from './BookingStatusBadge';
import { BookingStatusStepper } from './BookingStatusStepper';
import { AssignVehicleDriverModal } from './AssignVehicleDriverModal';
import { QuoteCalculatorModal } from './QuoteCalculatorModal';
import { useCurrency } from '@/hooks/useCurrency';
import type { BookingItem, BookingStatus, AssignedVehicle, ChauffeurDriver, AssignedTourGuide } from '@/types/booking';
import {
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  Clock,
  Users,
  Hotel,
  Car,
  Plane,
  FileText,
  DollarSign,
  Calculator,
  MapPin,
  PlusCircle,
  Copy,
  Check,
} from 'lucide-react';
import { toast } from 'sonner';

interface BookingDetailsDrawerProps {
  booking: BookingItem | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string | number, status: BookingStatus) => void;
  onAssign: (
    id: string | number,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
    guide: AssignedTourGuide | null,
  ) => void;
  onAddNote?: (id: string | number, note: string) => void;
}

export const BookingDetailsDrawer: React.FC<BookingDetailsDrawerProps> = ({
  booking,
  isOpen,
  onClose,
  onStatusChange,
  onAssign,
  onAddNote,
}) => {
  const { formatPrice } = useCurrency();
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');
  const [copied, setCopied] = useState(false);

  if (!booking) return null;

  const isVehicleOnly =
    (booking.type || '').toUpperCase() === 'VEHICLE_ONLY' ||
    (booking.type as string) === 'inquiry';

  const handleCopySummary = () => {
    const summary = isVehicleOnly
      ? `Wayfarer Fleet Booking #${booking.referenceId}
Customer: ${booking.customerName} (${booking.customerPhone}, ${booking.customerEmail})
Vehicle: ${booking.requestedVehicleType || 'Chauffeured Charter'}
Dates: ${booking.startDate} to ${booking.endDate} (${booking.durationDays} Days)
Route: Pickup: ${booking.pickupLocation || 'CMB Airport'} → Dropoff: ${booking.dropoffLocation || 'Island'}
Party: ${booking.adultsCount} Adults, ${booking.childrenCount} Children
Status: ${booking.status.toUpperCase()}
Quote: $${booking.quotedPriceUSD} USD`
      : `Wayfarer Booking #${booking.referenceId}
Customer: ${booking.customerName} (${booking.customerPhone}, ${booking.customerEmail})
Tour: ${booking.tourTitle}
Dates: ${booking.startDate} to ${booking.endDate} (${booking.durationDays} Days)
Party: ${booking.adultsCount} Adults, ${booking.childrenCount} Children
Status: ${booking.status.toUpperCase()}
Quote: $${booking.quotedPriceUSD} USD`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    toast.success('Booking summary copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddInternalNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !onAddNote) return;
    onAddNote(booking.id, newNoteText.trim());
    setNewNoteText('');
    toast.success('Internal note added to audit log');
  };

  const whatsappPhoneClean = booking.customerPhone.replace(/[^0-9]/g, '');

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-2xl overflow-y-auto p-0 flex flex-col bg-[#F4F3F7]"
        >
          {/* Top Sticky Header */}
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md p-6 border-b border-slate-200 shadow-xs space-y-3">
            <div className="flex items-start justify-between pr-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#8069BF] bg-[#8069BF]/10 px-2.5 py-0.5 rounded-lg border border-[#8069BF]/20">
                    {booking.referenceId}
                  </span>
                  <Badge
                    variant="secondary"
                    className={`uppercase text-[10px] font-bold ${
                      isVehicleOnly
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-purple-50 text-purple-800 border border-purple-200'
                    }`}
                  >
                    {isVehicleOnly ? 'Fleet Charter' : booking.type.replace('_', ' ')}
                  </Badge>
                </div>
                <SheetTitle className="text-xl font-extrabold text-[#1F1B26]">
                  {booking.customerName}
                </SheetTitle>
                <SheetDescription className="text-xs text-[#79767D] flex items-center gap-2">
                  <span>Created {new Date(booking.createdAt).toLocaleDateString()}</span>
                  {booking.customerCountry && (
                    <>
                      <span>•</span>
                      <span>📍 {booking.customerCountry}</span>
                    </>
                  )}
                  {isVehicleOnly && booking.requestedVehicleType && (
                    <>
                      <span>•</span>
                      <span className="font-semibold text-amber-800">
                        🚗 {booking.requestedVehicleType}
                      </span>
                    </>
                  )}
                </SheetDescription>
              </div>

              <BookingStatusBadge status={booking.status} />
            </div>

            {/* Quick Actions Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`https://wa.me/${whatsappPhoneClean}?text=Hello%20${encodeURIComponent(
                  booking.customerName,
                )},%20this%20is%20Wayfarer%20Tour%20Concierge%20regarding%20your%20Sri%20Lanka%20booking%20(${booking.referenceId}).`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Guest</span>
              </a>

              <a
                href={`tel:${booking.customerPhone}`}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Call</span>
              </a>

              <a
                href={`mailto:${booking.customerEmail}?subject=Wayfarer%20Tour%20Booking%20${booking.referenceId}`}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#8069BF]" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition ml-auto cursor-pointer"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Drawer Body Content */}
          <div className="p-6 space-y-6 flex-1">
            {/* 1. Workflow Pipeline Stepper */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-[#1F1B26] uppercase tracking-wider block">
                Booking Status Progression
              </label>
              <BookingStatusStepper
                currentStatus={booking.status}
                onSelectStatus={(nextStatus) => {
                  onStatusChange(booking.id, nextStatus);
                  toast.success(`Booking status updated to ${nextStatus.replace('_', ' ')}`);
                }}
              />
            </div>

            {/* 2. Customer & Contact Details Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
                <Users className="w-4 h-4 text-[#8069BF]" />
                <span>Customer Contact Dossier</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-[#79767D] uppercase font-semibold block">
                    Full Name
                  </span>
                  <span className="font-bold text-[#1F1B26] text-sm">{booking.customerName}</span>
                </div>

                <div>
                  <span className="text-[10px] text-[#79767D] uppercase font-semibold block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${booking.customerPhone}`}
                    className="font-semibold text-[#8069BF] hover:underline"
                  >
                    {booking.customerPhone}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] text-[#79767D] uppercase font-semibold block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${booking.customerEmail}`}
                    className="font-semibold text-[#8069BF] hover:underline"
                  >
                    {booking.customerEmail}
                  </a>
                </div>

                <div>
                  <span className="text-[10px] text-[#79767D] uppercase font-semibold block">
                    Country / Preferred Channel
                  </span>
                  <span className="font-semibold text-slate-700">
                    {booking.customerCountry || 'Not specified'} ({booking.preferredContact})
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Tour / Fleet Charter Details Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
                {isVehicleOnly ? (
                  <>
                    <Car className="w-4 h-4 text-[#ca9e48]" />
                    <span>Private Chauffeur Charter Specification</span>
                  </>
                ) : (
                  <>
                    <MapPin className="w-4 h-4 text-[#8069BF]" />
                    <span>Tour & Itinerary Details</span>
                  </>
                )}
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] text-[#79767D] uppercase font-semibold block">
                    {isVehicleOnly ? 'Selected Fleet Vehicle Category' : 'Tour Title / Package'}
                  </span>
                  <span className="font-extrabold text-[#1F1B26] text-sm">
                    {isVehicleOnly ? (
                      <span className="text-[#7a591e] flex items-center gap-1.5">
                        <Car className="w-4 h-4 text-[#ca9e48]" />
                        <span>{booking.requestedVehicleType || booking.tourTitle}</span>
                      </span>
                    ) : (
                      booking.tourTitle
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#FAF8F5] p-3 rounded-xl border border-slate-200/60">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Start Date</span>
                    <span className="font-bold text-[#1F1B26] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#8069BF]" />
                      {booking.startDate}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">End Date</span>
                    <span className="font-bold text-[#1F1B26] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#8069BF]" />
                      {booking.endDate}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Duration</span>
                    <span className="font-bold text-[#1F1B26] flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8069BF]" />
                      {booking.durationDays} Days
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Party Size</span>
                    <span className="font-bold text-[#1F1B26] flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#8069BF]" />
                      {booking.adultsCount} Ad{booking.childrenCount > 0 ? `, ${booking.childrenCount} Ch` : ''}
                    </span>
                  </div>
                </div>

                {/* Pickup & Dropoff Routing Details (Crucial for Fleet Charter) */}
                {(booking.pickupLocation || booking.dropoffLocation) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-amber-50/50 rounded-xl border border-amber-200/60 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block mb-0.5">
                        📍 Pickup Point
                      </span>
                      <span className="font-semibold text-[#1F1B26] block">
                        {booking.pickupLocation || 'Not specified'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block mb-0.5">
                        🏁 Dropoff Point
                      </span>
                      <span className="font-semibold text-[#1F1B26] block">
                        {booking.dropoffLocation || 'Same as pickup / Island tour'}
                      </span>
                    </div>
                  </div>
                )}

                {booking.destinationsList && booking.destinationsList.length > 0 && (
                  <div>
                    <span className="text-[10px] text-[#79767D] uppercase font-semibold block mb-1">
                      Included Destinations & Waypoints
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {booking.destinationsList.map((dest, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold"
                        >
                          {dest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 4. Fleet, Driver & Tour Guide Assignment Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#8069BF]" />
                  <span>Operations & Guiding Resources</span>
                </h3>

                <AdminButton
                  size="sm"
                  variant="outline"
                  onClick={() => setIsAssignModalOpen(true)}
                  className="text-xs text-[#8069BF] border-[#8069BF]/30 hover:bg-[#8069BF]/10 h-7 font-bold"
                >
                  {booking.assignedVehicle || booking.assignedDriver || booking.assignedGuide
                    ? 'Re-assign / Modify'
                    : '+ Assign Vehicle, Driver & Guide'}
                </AdminButton>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* 1. Assigned Vehicle */}
                <div className="p-3.5 rounded-xl border border-slate-200/70 bg-[#FAF8F5] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Chauffeured Vehicle
                    </span>
                    {booking.assignedVehicle ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                        Linked
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                        Unassigned Plate
                      </span>
                    )}
                  </div>

                  {booking.assignedVehicle ? (
                    <div className="space-y-1">
                      <div className="font-extrabold text-[#1F1B26] text-xs">
                        {booking.assignedVehicle.name}
                      </div>
                      <div className="text-[11px] text-[#8069BF] font-mono font-bold">
                        Plate: {booking.assignedVehicle.regNumber}
                      </div>
                      <div className="text-[10px] text-[#7C7296]">
                        {booking.assignedVehicle.capacityPax}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-[11px] text-slate-500">
                        Selected Category:{' '}
                        <span className="font-bold text-[#7a591e] block">
                          {booking.requestedVehicleType || 'Toyota KDH VIP Van'}
                        </span>
                      </div>
                      <span className="text-[10px] text-amber-700 font-medium block">
                        Requires vehicle dispatch assignment
                      </span>
                    </div>
                  )}
                </div>

                {/* 2. Assigned Driver */}
                <div className="p-3.5 rounded-xl border border-slate-200/70 bg-[#FAF8F5] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Vehicle Driver
                    </span>
                    {booking.assignedDriver ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                        Assigned
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                        Unassigned
                      </span>
                    )}
                  </div>

                  {booking.assignedDriver ? (
                    <div className="space-y-1">
                      <div className="font-extrabold text-[#1F1B26] text-xs">
                        {booking.assignedDriver.name}
                      </div>
                      <div className="text-[11px] text-[#8069BF] font-semibold">
                        📞 {booking.assignedDriver.phone}
                      </div>
                      {booking.assignedDriver.licenseNo && (
                        <div className="text-[10px] text-slate-400 font-mono">
                          Lic: {booking.assignedDriver.licenseNo}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-500">
                      {isVehicleOnly
                        ? 'English-speaking chauffeur required. Click modify above.'
                        : 'No chauffeur assigned yet. Click modify above.'}
                    </div>
                  )}
                </div>

                {/* 3. Assigned Tour Guide */}
                <div className="p-3.5 rounded-xl border border-slate-200/70 bg-[#FAF8F5] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      SLTDA Tour Guide
                    </span>
                    {booking.assignedGuide ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                        Assigned
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                        {isVehicleOnly ? 'Chauffeur Only' : 'Optional / None'}
                      </span>
                    )}
                  </div>

                  {booking.assignedGuide ? (
                    <div className="space-y-1">
                      <div className="font-extrabold text-[#1F1B26] text-xs flex items-center justify-between">
                        <span className="truncate">{booking.assignedGuide.name}</span>
                        {booking.assignedGuide.rating && (
                          <span className="text-[10px] text-amber-500 font-bold">
                            ★ {booking.assignedGuide.rating}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-emerald-700 font-semibold">
                        🛡️ {booking.assignedGuide.sltdaLicenseNo || 'SLTDA Guide'}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        🗣️ {booking.assignedGuide.languages?.join(', ') || 'English'}
                      </div>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-500">
                      {isVehicleOnly
                        ? 'Standard chauffeur charter (dedicated SLTDA tour guide not requested).'
                        : 'No dedicated tour guide assigned for this booking.'}
                    </div>
                  )}
                </div>
              </div>

              {/* Logistics note */}
              {(booking.flightNumber || booking.hotelTier) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {booking.flightNumber && (
                    <div className="flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 text-[#8069BF]" />
                      <span className="font-semibold">Flight: {booking.flightNumber}</span>
                    </div>
                  )}
                  {booking.hotelTier && (
                    <div className="flex items-center gap-1.5">
                      <Hotel className="w-3.5 h-3.5 text-[#C9A74D]" />
                      <span className="capitalize">{booking.hotelTier.replace('-', ' ')}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 5. Special Notes & Dietary Requirements */}
            {(booking.specialNotes || booking.dietaryRequirements) && (
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
                  <FileText className="w-4 h-4 text-[#8069BF]" />
                  <span>Guest Remarks & Special Notes</span>
                </h3>

                {booking.specialNotes && (
                  <div className="text-xs text-slate-700 bg-amber-50/70 p-3 rounded-xl border border-amber-200/60 leading-relaxed space-y-2">
                    <strong className="text-amber-900 block text-[11px] mb-0.5">
                      Special Requests & Booking Notes:
                    </strong>
                    {booking.specialNotes.includes(' | ') ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {booking.specialNotes.split(' | ').map((noteSegment, idx) => (
                          <span
                            key={idx}
                            className="inline-block px-2.5 py-1 rounded-lg bg-white/90 border border-amber-300/70 text-slate-800 text-[11px] font-medium shadow-2xs"
                          >
                            {noteSegment}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p>{booking.specialNotes}</p>
                    )}
                  </div>
                )}

                {booking.dietaryRequirements && (
                  <div className="text-xs text-slate-700 bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/60 leading-relaxed">
                    <strong className="text-emerald-900 block text-[11px] mb-0.5">
                      Dietary Requirements:
                    </strong>
                    {booking.dietaryRequirements}
                  </div>
                )}
              </div>
            )}

            {/* 6. Pricing & Financial Overview */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-[#C9A74D]" />
                  <span>Financial & Payment Status</span>
                </h3>
                <AdminButton
                  type="button"
                  size="sm"
                  onClick={() => setIsQuoteModalOpen(true)}
                  icon={<Calculator className="w-3.5 h-3.5" />}
                  className="h-7 px-3 text-xs font-bold bg-[#8069BF] hover:bg-[#6c55aa] text-white rounded-lg shadow-xs cursor-pointer"
                >
                  {booking.quotedPriceUSD ? 'Adjust Quote' : 'Generate Quote'}
                </AdminButton>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">
                    Quoted Package
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-[#1F1B26]">
                    {booking.quotedPriceUSD ? formatPrice(booking.quotedPriceUSD) : 'Not Quoted'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">
                    30% Deposit Due
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-[#8069BF]">
                    {booking.quotedPriceUSD
                      ? formatPrice(booking.depositRequiredUSD || Math.round(booking.quotedPriceUSD * 0.3))
                      : '—'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">
                    Deposit Paid
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-emerald-600">
                    {formatPrice(booking.depositPaidUSD || 0)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-slate-200/70">
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">
                    Payment Status
                  </span>
                  <span className="text-xs font-extrabold capitalize text-slate-700 block mt-1">
                    {(booking.paymentStatus || 'pending').replace('_', ' ')}
                  </span>
                </div>
              </div>

              {booking.quoteNotes && (
                <div className="p-3 rounded-xl bg-[#FAF9FC] border border-[#8069BF]/20 text-xs text-slate-600 space-y-1">
                  <span className="font-bold text-[#8069BF] text-[10px] uppercase block">
                    Active Quote Inclusions & Terms:
                  </span>
                  <p className="leading-relaxed">{booking.quoteNotes}</p>
                </div>
              )}
            </div>

            {/* 7. Audit Timeline & Activity Log */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1B26] flex items-center gap-2 border-b border-slate-100 pb-2">
                <Clock className="w-4 h-4 text-[#8069BF]" />
                <span>Operational Audit Timeline</span>
              </h3>

              <div className="space-y-3">
                {booking.activityLogs?.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-3 text-xs pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#8069BF] mt-1.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#1F1B26]">{log.action}</span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#79767D]">
                        By: <span className="font-semibold text-slate-600">{log.performedBy}</span>
                      </div>
                      {log.note && (
                        <div className="mt-1 p-2 rounded bg-slate-50 text-[11px] text-slate-700 italic border border-slate-100">
                          "{log.note}"
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Note Form */}
              <form onSubmit={handleAddInternalNote} className="pt-2 flex gap-2">
                <input
                  type="text"
                  placeholder="Add internal concierge note..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-[#FAF8F5] focus:outline-none focus:border-[#8069BF]"
                />
                <AdminButton
                  type="submit"
                  size="sm"
                  icon={<PlusCircle className="w-3.5 h-3.5" />}
                  className="bg-[#8069BF] text-white text-xs h-auto py-2"
                >
                  Post
                </AdminButton>
              </form>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Assignment Modal */}
      <AssignVehicleDriverModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        booking={booking}
        onConfirmAssignment={(bId, veh, drv, gui) => {
          onAssign(bId, veh, drv, gui);
          toast.success('Operations resources assigned successfully!');
        }}
      />

      {/* Quote Breakdown & Cost Sheet Modal */}
      <QuoteCalculatorModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        booking={booking}
      />
    </>
  );
};
