import React, { useState } from 'react';
import type { TourPackage, VehicleCompatibilityType } from '@/types/tour';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MapPin, Car, Plus, Check, Users, Luggage, Navigation } from 'lucide-react';

interface DestinationsVehiclesLinkerProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
}

const PRESET_DESTINATIONS = [
  'Sigiriya',
  'Dambulla',
  'Kandy',
  'Nuwara Eliya',
  'Ella',
  'Yala National Park',
  'Galle Fort',
  'Mirissa',
  'Bentota',
  'Colombo',
  'Negombo',
  'Anuradhapura',
  'Polonnaruwa',
  'Trincomalee',
  'Jaffna',
  'Wilpattu',
  'Sinharaja Rainforest',
  'Knuckles Mountain Range',
  'Udawalawe',
  'Tangalle',
  'Arugam Bay',
];

const VEHICLE_OPTIONS: {
  type: VehicleCompatibilityType;
  name: string;
  passengers: string;
  luggage: string;
  desc: string;
}[] = [
  {
    type: 'Sedan',
    name: 'Executive Sedan (Toyota Prius / Premio / Axio)',
    passengers: '1 - 3 Passengers',
    luggage: '2 Standard Suitcases',
    desc: 'Ideal for couples, solo travelers, and corporate VIPs seeking nimble comfort.',
  },
  {
    type: 'SUV',
    name: 'Premium Luxury SUV (Toyota Prado / Mitsubishi Montero)',
    passengers: '3 - 4 Passengers',
    luggage: '3 Large Bags',
    desc: 'High ground clearance, panoramic hillside views, supreme comfort for tea trails.',
  },
  {
    type: 'Van',
    name: 'High-Roof Luxury Van (Toyota KDH / HiAce Commuter)',
    passengers: '4 - 7 Passengers',
    luggage: '6 Large Suitcases',
    desc: 'Plush reclining captain seats, dual AC, perfect for families and small groups.',
  },
  {
    type: 'Mini-coach',
    name: 'Executive Mini-Coach (Toyota Coaster / Rosa)',
    passengers: '8 - 14 Passengers',
    luggage: '12+ Suitcases',
    desc: 'Spacious touring coach with PA microphone system for guided delegations.',
  },
];

export const DestinationsVehiclesLinker: React.FC<DestinationsVehiclesLinkerProps> = ({
  formData,
  onChange,
}) => {
  const [customDestInput, setCustomDestInput] = useState('');

  const selectedDestinations = formData.destinations || [];
  const selectedVehicles = formData.supportedVehicles || ['Sedan', 'SUV', 'Van'];

  const handleToggleDestination = (dest: string) => {
    const exists = selectedDestinations.includes(dest);
    const updated = exists
      ? selectedDestinations.filter((d) => d !== dest)
      : [...selectedDestinations, dest];
    onChange({ destinations: updated });
  };

  const handleAddCustomDestination = () => {
    if (!customDestInput.trim()) return;
    const dest = customDestInput.trim();
    if (!selectedDestinations.includes(dest)) {
      onChange({ destinations: [...selectedDestinations, dest] });
    }
    setCustomDestInput('');
  };

  const handleRemoveDestination = (dest: string) => {
    onChange({
      destinations: selectedDestinations.filter((d) => d !== dest),
    });
  };

  const handleToggleVehicle = (vehicle: VehicleCompatibilityType) => {
    const exists = selectedVehicles.includes(vehicle);
    let updated: VehicleCompatibilityType[];
    if (exists) {
      if (selectedVehicles.length === 1) return; // Must have at least 1 vehicle option
      updated = selectedVehicles.filter((v) => v !== vehicle);
    } else {
      updated = [...selectedVehicles, vehicle];
    }
    onChange({ supportedVehicles: updated });
  };

  return (
    <div className="space-y-6">
      {/* Destinations Covered Setup */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Destinations Covered in Tour ({selectedDestinations.length} Selected)
            </h3>
            <p className="text-xs text-slate-500">
              Select all regions and stops included in this Sri Lanka itinerary.
            </p>
          </div>
        </div>

        {/* Circuit Route Visualizer */}
        {selectedDestinations.length > 0 && (
          <div className="p-4 bg-gradient-to-r from-slate-900 to-[#1F1B26] text-white rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-[#C9A74D] text-[10px] font-bold uppercase tracking-wider">
              <Navigation className="w-3.5 h-3.5" />
              <span>Tour Travel Circuit Sequence</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              {selectedDestinations.map((dest, idx) => (
                <React.Fragment key={dest}>
                  <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 text-slate-100">
                    {dest}
                  </span>
                  {idx < selectedDestinations.length - 1 && (
                    <span className="text-[#C9A74D] font-black">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Selected Destination Chips */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Active Selected Destinations
          </label>
          <div className="flex flex-wrap gap-2 min-h-[42px] p-3 bg-slate-50 rounded-2xl border border-slate-200">
            {selectedDestinations.length > 0 ? (
              selectedDestinations.map((dest) => (
                <span
                  key={dest}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#8069BF] text-white font-bold shadow-2xs"
                >
                  <MapPin className="w-3 h-3 text-[#C9A74D]" />
                  <span>{dest}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDestination(dest)}
                    className="w-4 h-4 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-[10px] ml-1"
                  >
                    ✕
                  </button>
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">
                No destinations selected yet. Click from the suggestions below.
              </span>
            )}
          </div>
        </div>

        {/* Add custom destination input */}
        <div className="flex gap-2">
          <Input
            value={customDestInput}
            onChange={(e) => setCustomDestInput(e.target.value)}
            placeholder="Add a custom destination or landmark (e.g., Wilpattu Safari, Sinharaja)..."
            className="text-xs rounded-xl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCustomDestination();
              }
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={handleAddCustomDestination}
            className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shrink-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add Destination
          </Button>
        </div>

        {/* Preset suggestions picker */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Popular Sri Lanka Tourist Hubs
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_DESTINATIONS.map((dest) => {
              const isSelected = selectedDestinations.includes(dest);
              return (
                <button
                  type="button"
                  key={dest}
                  onClick={() => handleToggleDestination(dest)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border transition flex items-center gap-1 ${
                    isSelected
                      ? 'bg-[#8069BF]/10 text-[#8069BF] border-[#8069BF]/40 ring-1 ring-[#8069BF]/20'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-[#8069BF]" />}
                  <span>{dest}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Vehicle Options Setup */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Connected Vehicle Fleet Options ({selectedVehicles.length} Supported)
            </h3>
            <p className="text-xs text-slate-500">
              Select vehicle classes that travelers can choose when booking or requesting quotes for
              this tour.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VEHICLE_OPTIONS.map((veh) => {
            const isSelected = selectedVehicles.includes(veh.type);

            return (
              <div
                key={veh.type}
                onClick={() => handleToggleVehicle(veh.type)}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'border-[#8069BF] bg-[#8069BF]/5 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#8069BF] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-[#1F1B26] font-outfit">
                        {veh.name}
                      </div>
                      <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
                        Class: {veh.type}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#8069BF] text-white border-[#8069BF]'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{veh.desc}</p>

                <div className="flex items-center gap-3 pt-2 border-t border-slate-100/80 text-[11px] font-semibold text-slate-500">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#8069BF]" />
                    <span>{veh.passengers}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Luggage className="w-3.5 h-3.5 text-amber-600" />
                    <span>{veh.luggage}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
