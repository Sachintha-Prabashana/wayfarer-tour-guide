import React from 'react';
import { Car, Trash2, MessageSquare, ShieldCheck, Award, Headphones } from 'lucide-react';
import { useItineraryStore, VEHICLE_OPTIONS } from '@/stores/itineraryStore';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';
import { buildWhatsAppInquiryUrl } from '@/utils/whatsapp';

export const LiveOverviewSidebar: React.FC = () => {
  const { data: publicSettings } = usePublicSettingsQuery();
  const adminPhone = publicSettings?.agencyProfile?.whatsappNumber || '+94 77 123 4567';
  const {
    stops,
    removeStop,
    selectedVehicle,
    selectedVehicleName,
    selectedVehicleCapacity,
    selectedVehicleLuggage,
    adultsCount,
    childrenCount,
    getCalculatedDays,
    getFormattedDateRange,
    getRouteCategoryDistribution,
  } = useItineraryStore();

  const days = getCalculatedDays();
  const nights = Math.max(1, days - 1);
  const dateRangeStr = getFormattedDateRange();
  const distribution = getRouteCategoryDistribution();

  const fallbackVehicleObj =
    VEHICLE_OPTIONS.find((v) => v.id === selectedVehicle) || VEHICLE_OPTIONS[0];

  const displayVehicleTitle =
    selectedVehicleName || fallbackVehicleObj?.title || selectedVehicle || 'Private Chauffeured Fleet';

  const displayVehicleSubtitle = selectedVehicleCapacity
    ? `Up to ${selectedVehicleCapacity} Guests • ${selectedVehicleLuggage || 2} Luggage Bags`
    : fallbackVehicleObj?.subtitle || 'Dedicated Chauffeur & Island Fuel included';

  return (
    <div className="space-y-6">
      {/* Main Sidebar Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#7C7296]/20 shadow-md space-y-6 relative overflow-hidden">
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-bold text-[#7C7296] uppercase tracking-wider">
            <span>Live Overview</span>
            <span className="w-2 h-2 rounded-full bg-[#C9A74D] animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-[#1F1B26] tracking-tight">Your Curated Journey</h2>
        </div>

        {/* Stats Panel */}
        <div className="bg-[#F4F3F7] rounded-2xl p-4 space-y-2.5 text-xs">
          <div className="flex justify-between items-center text-[#79767D]">
            <span className="font-medium">Duration:</span>
            <span className="font-bold text-[#1F1B26]">
              {days} Days / {nights} Nights
            </span>
          </div>

          <div className="flex justify-between items-center text-[#79767D]">
            <span className="font-medium">Dates:</span>
            <span className="font-bold text-[#1F1B26]">{dateRangeStr}</span>
          </div>

          <div className="flex justify-between items-center text-[#79767D]">
            <span className="font-medium">Travelers:</span>
            <span className="font-bold text-[#1F1B26]">
              {adultsCount} {adultsCount === 1 ? 'Adult' : 'Adults'}, {childrenCount} Children
            </span>
          </div>

          {/* Indicative Price Estimation Box */}
          <div className="pt-2 border-t border-stone-200/60 flex justify-between items-baseline">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#8069BF] block">
                Indicative Estimate
              </span>
              <span className="text-[10px] text-slate-400">Private vehicle & chauffeur</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-[#1F1B26] block">
                ${Math.max(1, days) * (selectedVehicle === 'van' ? 95 : selectedVehicle === 'suv' ? 115 : selectedVehicle === 'bus' ? 160 : 70)} USD
              </span>
              <span className="text-[9px] text-[#C9A74D] font-semibold">Subject to concierge review</span>
            </div>
          </div>
        </div>

        {/* Selected Stops */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#79767D]">
              Selected Stops ({stops.length})
            </h3>
          </div>

          {stops.length === 0 ? (
            <p className="text-xs text-stone-400 italic py-2">
              No destinations selected yet. Choose stops in Step 2.
            </p>
          ) : (
            <ul className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {stops.map((stop, idx) => (
                <li
                  key={stop.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F4F3F7]/70 hover:bg-[#F4F3F7] transition border border-[#7C7296]/10 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-4 h-4 rounded-full bg-[#C9A74D]/20 text-[#C9A74D] border border-[#C9A74D]/40 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#1F1B26] truncate">{stop.name}</span>
                  </div>
                  <button
                    onClick={() => removeStop(stop.id)}
                    className="p-1 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition rounded-lg hover:bg-red-50 cursor-pointer shrink-0"
                    title="Remove destination"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Selected Fleet */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#79767D]">
            Selected Fleet
          </h3>
          <div className="p-3.5 rounded-2xl bg-[#8069BF]/10 border border-[#8069BF]/25 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#8069BF] text-white shrink-0 shadow-xs">
              <Car className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 text-xs">
              <p className="font-bold text-[#1F1B26]">{displayVehicleTitle}</p>
              <p className="text-[11px] text-[#7C7296] font-medium">{displayVehicleSubtitle}</p>
            </div>
          </div>
        </div>

        {/* Route Distribution Progress Bar */}
        <div className="space-y-2 pt-1 border-t border-stone-100">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold uppercase tracking-wider text-[#79767D] text-[11px]">
              Route Distribution
            </span>
            <span className="text-[10px] text-[#7C7296] font-semibold">
              {stops.length} Destinations
            </span>
          </div>

          {/* Segmented Bar */}
          <div className="h-2.5 w-full rounded-full bg-stone-200 overflow-hidden flex">
            <div
              style={{ width: `${distribution.heritage}%` }}
              className="bg-[#8069BF] h-full transition-all duration-500"
              title={`Heritage: ${distribution.heritage}%`}
            />
            <div
              style={{ width: `${distribution.nature}%` }}
              className="bg-[#7C7296] h-full transition-all duration-500"
              title={`Nature: ${distribution.nature}%`}
            />
            <div
              style={{ width: `${distribution.coast}%` }}
              className="bg-[#C9A74D] h-full transition-all duration-500"
              title={`Coast: ${distribution.coast}%`}
            />
          </div>

          {/* Category Dots Legend */}
          <div className="flex items-center justify-between text-[11px] pt-1 text-[#79767D]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#8069BF]" />
              <span>Heritage ({distribution.heritage}%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#7C7296]" />
              <span>Nature ({distribution.nature}%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C9A74D]" />
              <span>Coast ({distribution.coast}%)</span>
            </div>
          </div>
        </div>

        {/* WhatsApp Direct Concierge Box */}
        <div className="p-4 rounded-2xl bg-[#F4F3F7] border border-[#7C7296]/20 space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl bg-[#C9A74D]/20 text-[#C9A74D] shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#1F1B26]">Need faster advice?</p>
              <p className="text-[11px] text-[#79767D]">Speak directly to an on-island planner</p>
            </div>
          </div>

          <a
            href={buildWhatsAppInquiryUrl(adminPhone, {
              type: 'custom_tour',
              destinationsCount: stops.length,
              routeSummary: stops.map((s) => s.name).join(' ➔ ') || undefined,
              selectedVehicleTier: displayVehicleTitle,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 rounded-xl bg-white border border-[#7C7296]/30 text-xs font-bold text-[#1F1B26] hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF] transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span>WhatsApp Concierge ({adminPhone})</span>
          </a>
        </div>
      </div>

      {/* Trust Badges Footer */}
      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold text-[#79767D] uppercase tracking-wider pt-1">
        <div className="flex flex-col items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-[#C9A74D]" />
          <span>100% Private</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Award className="w-4 h-4 text-[#8069BF]" />
          <span>SLTDA Licensed</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Headphones className="w-4 h-4 text-[#C9A74D]" />
          <span>24/7 Island Care</span>
        </div>
      </div>
    </div>
  );
};
