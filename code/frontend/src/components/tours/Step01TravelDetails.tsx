import React from 'react';
import { Calendar, Plane, ArrowRight, Minus, Plus } from 'lucide-react';
import { useItineraryStore } from '@/stores/itineraryStore';

export const Step01TravelDetails: React.FC = () => {
  const {
    startDate,
    endDate,
    adultsCount,
    childrenCount,
    pickupPoint,
    dropoffPoint,
    setStartDate,
    setEndDate,
    setAdultsCount,
    setChildrenCount,
    setPickupPoint,
    setDropoffPoint,
    setCurrentStep,
    getCalculatedDays,
  } = useItineraryStore();

  const estimatedDays = getCalculatedDays();

  const STANDARD_HUBS = [
    'Bandaranaike International Airport (CMB)',
    'Mattala Rajapaksa International Airport (HRI)',
    'Colombo City Hotel / Residence',
    'Negombo Beach Hotel',
    'Bentota / Coastal Resort',
    'Kandy City Hotel',
    'Galle Fort / Southern Coast Hotel',
  ];

  const CUSTOM_OPTION_VALUE = '__CUSTOM__';

  const [isCustomPickup, setIsCustomPickup] = React.useState(
    () => !STANDARD_HUBS.includes(pickupPoint) && pickupPoint !== '',
  );
  const [isCustomDropoff, setIsCustomDropoff] = React.useState(
    () => !STANDARD_HUBS.includes(dropoffPoint) && dropoffPoint !== '',
  );

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#7C7296]/20 shadow-md space-y-8">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1F1B26] tracking-tight">
              Trip Dates & Party Size
            </h2>
            <p className="text-xs text-[#79767D] mt-1">
              Define your target calendar timeframe and traveling members.
            </p>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center px-3 py-1 rounded-full bg-[#C9A74D]/15 text-[#96742a] border border-[#C9A74D]/30 text-[10px] font-bold uppercase tracking-wider">
            STEP 01 OF 03
          </span>
        </div>

        {/* Date Row & Estimated Days */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Start Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
              Start Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl px-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
              />
              <Calendar className="w-4 h-4 text-[#7C7296] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* End Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
              End Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl px-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
              />
              <Calendar className="w-4 h-4 text-[#7C7296] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Estimated Days */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
              Estimated Days
            </label>
            <div className="w-full bg-[#F4F3F7] border border-[#7C7296]/20 rounded-2xl px-4 py-3.5 text-xs font-extrabold text-[#8069BF] flex items-center justify-between">
              <span>{estimatedDays} Days</span>
              <span className="text-[10px] text-[#7C7296] font-semibold uppercase">
                Auto-calculated
              </span>
            </div>
          </div>
        </div>

        {/* Counter Row: Adults & Children */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Adults */}
          <div className="p-4 rounded-2xl bg-[#F4F3F7]/80 border border-[#7C7296]/15 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider">
                Adults (12+ YRS)
              </p>
              <p className="text-[11px] text-[#79767D]">Standard rate pax</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAdultsCount(adultsCount - 1)}
                className="w-9 h-9 rounded-xl bg-white border border-[#7C7296]/30 text-[#1F1B26] font-bold flex items-center justify-center hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF] transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-extrabold text-[#1F1B26] w-6 text-center">
                {adultsCount}
              </span>
              <button
                type="button"
                onClick={() => setAdultsCount(adultsCount + 1)}
                className="w-9 h-9 rounded-xl bg-white border border-[#7C7296]/30 text-[#1F1B26] font-bold flex items-center justify-center hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF] transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Children */}
          <div className="p-4 rounded-2xl bg-[#F4F3F7]/80 border border-[#7C7296]/15 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider">
                Children (0-11 YRS)
              </p>
              <p className="text-[11px] text-[#79767D]">Special child policy</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setChildrenCount(childrenCount - 1)}
                className="w-9 h-9 rounded-xl bg-white border border-[#7C7296]/30 text-[#1F1B26] font-bold flex items-center justify-center hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF] transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-extrabold text-[#1F1B26] w-6 text-center">
                {childrenCount}
              </span>
              <button
                type="button"
                onClick={() => setChildrenCount(childrenCount + 1)}
                className="w-9 h-9 rounded-xl bg-white border border-[#7C7296]/30 text-[#1F1B26] font-bold flex items-center justify-center hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF] transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Pickup & Drop-off Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pickup Point */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
                Pickup Point
              </label>
              <button
                type="button"
                onClick={() => {
                  if (isCustomPickup) {
                    setIsCustomPickup(false);
                    setPickupPoint(STANDARD_HUBS[0]);
                  } else {
                    setIsCustomPickup(true);
                    setPickupPoint('');
                  }
                }}
                className="text-[11px] font-semibold text-[#8069BF] hover:underline cursor-pointer"
              >
                {isCustomPickup ? '← Select Standard Hub' : '+ Custom Location'}
              </button>
            </div>

            {isCustomPickup ? (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter custom hotel, villa, or city address..."
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
                  autoFocus
                />
                <Plane className="w-4 h-4 text-[#8069BF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            ) : (
              <div className="relative">
                <select
                  value={STANDARD_HUBS.includes(pickupPoint) ? pickupPoint : CUSTOM_OPTION_VALUE}
                  onChange={(e) => {
                    if (e.target.value === CUSTOM_OPTION_VALUE) {
                      setIsCustomPickup(true);
                      setPickupPoint('');
                    } else {
                      setPickupPoint(e.target.value);
                    }
                  }}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition appearance-none"
                >
                  {STANDARD_HUBS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  <option value={CUSTOM_OPTION_VALUE}>+ Custom Location / Other Address...</option>
                </select>
                <Plane className="w-4 h-4 text-[#8069BF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>

          {/* Drop-off Point */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider block">
                Drop-off Point
              </label>
              <button
                type="button"
                onClick={() => {
                  if (isCustomDropoff) {
                    setIsCustomDropoff(false);
                    setDropoffPoint(STANDARD_HUBS[0]);
                  } else {
                    setIsCustomDropoff(true);
                    setDropoffPoint('');
                  }
                }}
                className="text-[11px] font-semibold text-[#8069BF] hover:underline cursor-pointer"
              >
                {isCustomDropoff ? '← Select Standard Hub' : '+ Custom Location'}
              </button>
            </div>

            {isCustomDropoff ? (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter custom hotel, villa, or city address..."
                  value={dropoffPoint}
                  onChange={(e) => setDropoffPoint(e.target.value)}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition"
                  autoFocus
                />
                <Plane className="w-4 h-4 text-[#8069BF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transform rotate-90" />
              </div>
            ) : (
              <div className="relative">
                <select
                  value={STANDARD_HUBS.includes(dropoffPoint) ? dropoffPoint : CUSTOM_OPTION_VALUE}
                  onChange={(e) => {
                    if (e.target.value === CUSTOM_OPTION_VALUE) {
                      setIsCustomDropoff(true);
                      setDropoffPoint('');
                    } else {
                      setDropoffPoint(e.target.value);
                    }
                  }}
                  className="w-full bg-[#F4F3F7] border border-[#7C7296]/25 rounded-2xl pl-10 pr-4 py-3.5 text-xs font-semibold text-[#1F1B26] focus:outline-none focus:border-[#8069BF] focus:bg-white transition appearance-none"
                >
                  {STANDARD_HUBS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  <option value={CUSTOM_OPTION_VALUE}>+ Custom Location / Other Address...</option>
                </select>
                <Plane className="w-4 h-4 text-[#8069BF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transform rotate-90" />
              </div>
            )}
          </div>
        </div>

        {/* Action Button Row */}
        <div className="flex justify-end pt-4 border-t border-stone-100">
          <button
            type="button"
            onClick={() => setCurrentStep(2)}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#8069BF] hover:bg-[#6752A5] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg shadow-[#8069BF]/25 hover:shadow-xl hover:scale-[1.01] transition duration-200 cursor-pointer"
          >
            <span>Continue to Route & Transport</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lower Media Cards (Highland Tea Estates & Yala Safari) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Media Card 1 */}
        <div className="relative h-48 rounded-3xl overflow-hidden shadow-sm group">
          <img
            src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop"
            alt="Highland Tea Estates"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
            <p className="text-white text-xs font-bold tracking-tight">
              Highland Tea Estates • Private Access
            </p>
          </div>
        </div>

        {/* Media Card 2 */}
        <div className="relative h-48 rounded-3xl overflow-hidden shadow-sm group">
          <img
            src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop"
            alt="Yala Wildlife Safari"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
            <p className="text-white text-xs font-bold tracking-tight">
              Yala Wildlife Safari • Naturalist Guided
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
