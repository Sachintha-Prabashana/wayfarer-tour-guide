import React, { useState } from 'react';
import { Calendar, Car, MapPin, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';

type VehicleType = 'van' | 'suv' | 'sedan';

const vehicleOptions: { key: VehicleType; label: string; sub: string }[] = [
  { key: 'van', label: 'Toyota KDH Van', sub: '4-10 Pax' },
  { key: 'suv', label: 'Prado 4x4 SUV', sub: '1-4 Pax' },
  { key: 'sedan', label: 'Luxury Sedan', sub: '1-3 Pax' },
];

export const CustomItineraryWidget: React.FC = () => {
  const { formatPrice } = useCurrency();
  const [days, setDays] = useState<number>(7);
  const [vehicle, setVehicle] = useState<VehicleType>('van');
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    'Sigiriya',
    'Ella',
    'Mirissa',
  ]);

  const availableDestinations = [
    'Sigiriya Rock',
    'Kandy Temple',
    'Nuwara Eliya',
    'Ella Train',
    'Mirissa Beach',
    'Yala Safari',
    'Galle Fort',
    'Colombo',
  ];

  const toggleDestination = (dest: string) => {
    if (selectedDestinations.includes(dest)) {
      if (selectedDestinations.length > 1) {
        setSelectedDestinations(selectedDestinations.filter((d) => d !== dest));
      }
    } else {
      setSelectedDestinations([...selectedDestinations, dest]);
    }
  };

  // Estimated calculation formula in USD
  const baseRate = vehicle === 'van' ? 75 : vehicle === 'suv' ? 110 : 55;
  const estimatedCostUSD = days * baseRate + selectedDestinations.length * 40;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl bg-gradient-to-br from-[#0c261e] via-[#143229] to-[#0a1f19] border border-[#c59e4b]/30 p-8 sm:p-12 overflow-hidden shadow-2xl">
        {/* Glowing backdrop elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c59e4b]/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c59e4b]/15 border border-[#c59e4b]/30 text-[#e0bd58] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Live Cost Estimator
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Build & Estimate Your Custom Sri Lanka Itinerary
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Design your dream trip at your own pace. Select duration, luxury transport fleet, and
              key Sri Lanka destinations to generate an instant estimate.
            </p>
            <div className="space-y-2.5 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#c59e4b]" />
                <span>100% Tailor-made with private dedicated chauffeur</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#c59e4b]" />
                <span>Zero hidden charges, fuel & highway tolls included</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Planner Form */}
          <div className="lg:col-span-7 bg-slate-950/70 border border-stone-800/90 p-6 sm:p-8 rounded-2xl space-y-6">
            {/* Step 1: Duration slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-200">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#c59e4b]" /> Trip Duration:
                </span>
                <span className="text-[#e0bd58] font-bold">{days} Days</span>
              </div>
              <input
                type="range"
                min={3}
                max={14}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-[#c59e4b]"
              />
            </div>

            {/* Step 2: Transport Vehicle selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 uppercase tracking-wider">
                <Car className="w-4 h-4 text-[#c59e4b]" /> Vehicle Preference:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {vehicleOptions.map((v) => (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => setVehicle(v.key)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      vehicle === v.key
                        ? 'bg-[#c59e4b]/20 border-[#c59e4b] text-white'
                        : 'bg-slate-900 border-stone-800 text-slate-400 hover:border-stone-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-100">{v.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{v.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Preferred Destinations pills */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-[#c59e4b]" /> Select Highlights to Include:
              </label>
              <div className="flex flex-wrap gap-2">
                {availableDestinations.map((dest) => {
                  const isSelected = selectedDestinations.includes(dest);
                  return (
                    <button
                      key={dest}
                      type="button"
                      onClick={() => toggleDestination(dest)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#c59e4b] text-[#0c261e] font-bold'
                          : 'bg-slate-900 border border-stone-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {dest} {isSelected ? '✓' : '+'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Estimate Output Bar */}
            <div className="pt-4 border-t border-stone-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block font-medium">
                  Est. Vehicle & Tour Price
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#e0bd58]">
                  {formatPrice(estimatedCostUSD)}
                </span>
                <span className="text-[11px] text-slate-400 block">
                  Includes Chauffeur, Fuel & Highway Taxes
                </span>
              </div>
              <Link
                to={PUBLIC_ROUTES.QUOTE_REQUEST}
                className="py-3.5 px-6 rounded-xl bg-[#c59e4b] hover:bg-[#b88f3a] text-[#0c261e] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/30 transition hover:scale-105"
              >
                Submit Custom Quote Request <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
