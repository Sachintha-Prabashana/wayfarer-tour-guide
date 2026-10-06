import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Plus,
  Search,
  Car,
  MapPin,
  CheckCircle2,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  useItineraryStore,
  ALL_AVAILABLE_DESTINATIONS,
  type DestinationStop,
} from '@/stores/itineraryStore';
import { useDestinationsQuery } from '@/hooks/queries/useDestinationsQuery';
import { useVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';

export const Step02DestinationsVehicle: React.FC = () => {
  const {
    stops,
    addStop,
    removeStop,
    selectedVehicle,
    selectedVehicleTypeId,
    setSelectedVehicleDetails,
    setCurrentStep,
  } = useItineraryStore();

  const [activeCategory, setActiveCategory] = useState<'All' | 'Heritage' | 'Nature' | 'Coast'>(
    'All',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  // Fetch live destinations from backend
  const { data: destinationsData, isLoading: isLoadingDestinations } = useDestinationsQuery({
    limit: 100,
  });

  // Fetch live vehicle types from backend
  const { data: vehicleTypesData = [], isLoading: isLoadingVehicleTypes } = useVehicleTypesQuery();

  // Combine or format destinations
  const destinationsList: DestinationStop[] = useMemo(() => {
    if (destinationsData?.data && destinationsData.data.length > 0) {
      return destinationsData.data.map((d) => {
        let cat: 'Heritage' | 'Nature' | 'Coast' = 'Heritage';
        const reg = (d.region || '').toLowerCase();
        if (
          reg.includes('coast') ||
          reg.includes('south') ||
          reg.includes('beach') ||
          reg.includes('western') ||
          reg.includes('eastern') ||
          reg.includes('bentota') ||
          reg.includes('galle') ||
          reg.includes('mirissa') ||
          reg.includes('tangalle') ||
          reg.includes('trincomalee')
        ) {
          cat = 'Coast';
        } else if (
          reg.includes('hill') ||
          reg.includes('wild') ||
          reg.includes('tea') ||
          reg.includes('nature') ||
          reg.includes('uva') ||
          reg.includes('sabaragamuwa') ||
          reg.includes('yala') ||
          reg.includes('ella') ||
          reg.includes('nuwara eliya')
        ) {
          cat = 'Nature';
        }

        return {
          id: String(d.id),
          name: d.name,
          region: d.region || 'Sri Lanka',
          days: 2,
          category: cat,
          imageUrl: d.imageUrl || undefined,
        };
      });
    }
    return ALL_AVAILABLE_DESTINATIONS;
  }, [destinationsData]);

  const filteredDestinations = useMemo(() => {
    return destinationsList.filter((dest) => {
      const matchesCategory = activeCategory === 'All' || dest.category === activeCategory;
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.region.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [destinationsList, activeCategory, searchQuery]);

  const isStopSelected = (id: string) => stops.some((s) => s.id === id || s.name === id);

  const toggleStop = (dest: DestinationStop) => {
    if (isStopSelected(dest.id)) {
      removeStop(dest.id);
    } else {
      addStop(dest);
    }
  };

  return (
    <div className="space-y-8">
      {/* Container Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#7C7296]/20 shadow-md space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1F1B26] tracking-tight">
              Destinations & Vehicle Selection
            </h2>
            <p className="text-xs text-[#79767D] mt-1">
              Customize your Sri Lanka itinerary stops and choose your preferred private vehicle
              fleet.
            </p>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center px-3 py-1 rounded-full bg-[#C9A74D]/15 text-[#96742a] border border-[#C9A74D]/30 text-[10px] font-bold uppercase tracking-wider">
            STEP 02 OF 03
          </span>
        </div>

        {/* 1. Destination Customizer */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8069BF]" />
                1. Select Destinations ({stops.length} Selected)
              </h3>
              <p className="text-xs text-[#79767D]">
                Click destinations to add or remove them from your curated route.
              </p>
            </div>

            {/* Category Filter Tabs & Search */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search stop..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#F4F3F7] border border-[#7C7296]/20 rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#1F1B26] placeholder-[#79767D] focus:outline-none focus:border-[#8069BF]"
                />
                <Search className="w-3.5 h-3.5 text-[#79767D] absolute left-2.5 inset-y-0 my-auto pointer-events-none" />
              </div>

              {(['All', 'Heritage', 'Nature', 'Coast'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#8069BF] text-white shadow-xs'
                      : 'bg-[#F4F3F7] text-[#7C7296] hover:bg-[#7C7296]/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Destinations Grid */}
          {isLoadingDestinations ? (
            <div className="py-12 flex items-center justify-center gap-2 text-slate-500 text-xs">
              <Loader2 className="w-5 h-5 animate-spin text-[#8069BF]" />
              <span>Loading island destinations...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDestinations.map((dest) => {
                const selected = isStopSelected(dest.id);
                const hasValidImage = Boolean(dest.imageUrl) && !failedImageIds[dest.id];

                return (
                  <div
                    key={dest.id}
                    onClick={() => toggleStop(dest)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                      selected
                        ? 'bg-[#8069BF]/10 border-[#8069BF] shadow-xs'
                        : 'bg-[#F4F3F7]/60 border-[#7C7296]/20 hover:border-[#8069BF]/40 hover:bg-white'
                    }`}
                  >
                    <div className="relative h-32 rounded-xl overflow-hidden bg-gradient-to-br from-[#F4F3F7] to-stone-200/80 flex items-center justify-center border border-[#7C7296]/10">
                      {hasValidImage ? (
                        <img
                          src={dest.imageUrl}
                          alt={dest.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={() =>
                            setFailedImageIds((prev) => ({ ...prev, [dest.id]: true }))
                          }
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-3 text-[#7C7296]">
                          <MapPin className="w-6 h-6 stroke-[1.5] text-[#8069BF]/60 mb-1" />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#79767D]">
                            No image provided
                          </span>
                        </div>
                      )}

                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold">
                        {dest.category}
                      </span>
                      {selected && (
                        <span className="absolute top-2 right-2 p-1 rounded-full bg-[#8069BF] text-white shadow-md">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#1F1B26] line-clamp-1">{dest.name}</p>
                      <p className="text-[11px] text-[#7C7296] font-medium">{dest.region}</p>
                    </div>

                    <button
                      type="button"
                      className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                        selected
                          ? 'bg-[#8069BF] text-white'
                          : 'bg-white border border-[#7C7296]/30 text-[#1F1B26] hover:bg-[#8069BF] hover:text-white hover:border-[#8069BF]'
                      }`}
                    >
                      {selected ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Added to Route</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Stop</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. Fleet & Transport Selection */}
        <div className="space-y-4 pt-4 border-t border-stone-100">
          <div>
            <h3 className="text-sm font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-2">
              <Car className="w-4 h-4 text-[#8069BF]" />
              2. Select Private Vehicle Fleet
            </h3>
            <p className="text-xs text-[#79767D]">
              All vehicles include a dedicated English-speaking chauffeur-guide, fuel, and island
              highway tolls.
            </p>
          </div>

          {isLoadingVehicleTypes ? (
            <div className="py-8 flex items-center justify-center gap-2 text-slate-500 text-xs">
              <Loader2 className="w-5 h-5 animate-spin text-[#8069BF]" />
              <span>Loading chauffeured fleet types...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vehicleTypesData.map((veh) => {
                const isSelected =
                  selectedVehicleTypeId === veh.id ||
                  (selectedVehicle &&
                    selectedVehicle.toLowerCase() === (veh.name || '').toLowerCase());
                return (
                  <div
                    key={veh.id}
                    onClick={() => {
                      setSelectedVehicleDetails({
                        id: veh.id,
                        name: veh.name,
                        capacity: veh.capacity,
                        luggageCap: veh.luggageCap,
                      });
                    }}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative ${
                      isSelected
                        ? 'bg-[#8069BF]/10 border-[#8069BF] shadow-md'
                        : 'bg-[#F4F3F7]/80 border-[#7C7296]/20 hover:border-[#8069BF]/40 hover:bg-white'
                    }`}
                  >
                    {veh.name.toLowerCase().includes('suv') && (
                      <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-[#C9A74D] text-[#1F1B26] text-[10px] font-extrabold uppercase tracking-wider shadow-xs flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Recommended
                      </span>
                    )}

                    <div className="flex items-start gap-3">
                      <div
                        className={`p-3 rounded-xl shrink-0 ${
                          isSelected
                            ? 'bg-[#8069BF] text-white'
                            : 'bg-white border border-[#7C7296]/20 text-[#7C7296]'
                        }`}
                      >
                        <Car className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-[#1F1B26]">{veh.name}</h4>
                        <p className="text-xs text-[#7C7296] font-medium">
                          Dedicated Chauffeur & Island Fuel included
                        </p>
                        <p className="text-[11px] text-[#C9A74D] font-extrabold">
                          Up to {veh.capacity} Guests • {veh.luggageCap || 2} Large Luggage
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#7C7296]/10 text-[10px] font-medium text-[#79767D]">
                      <span className="px-2 py-0.5 rounded-md bg-white/80 border border-[#7C7296]/15">
                        • Climate Controlled
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/80 border border-[#7C7296]/15">
                        • Comprehensive Insurance
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/80 border border-[#7C7296]/15">
                        • Onboard Wi-Fi
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Step Navigation Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-100">
          <button
            type="button"
            onClick={() => setCurrentStep(1)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#F4F3F7] border border-[#7C7296]/30 text-[#1F1B26] hover:bg-[#7C7296] hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Travel Details</span>
          </button>

          <button
            type="button"
            onClick={() => setCurrentStep(3)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#8069BF] hover:bg-[#6752A5] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg shadow-[#8069BF]/25 hover:scale-[1.01] transition duration-200 cursor-pointer"
          >
            <span>Continue to Your Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
