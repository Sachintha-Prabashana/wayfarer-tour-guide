import React from 'react';
import { Search, ArrowUpDown, X, Filter, Car, MapPin, DollarSign, Calendar, RotateCcw } from 'lucide-react';
import type { VehicleCompatibilityType } from '@/types/tour';
import { useCurrency } from '@/hooks/useCurrency';

export interface FilterState {
  searchQuery: string;
  selectedDestination: string;
  selectedDuration: string;
  selectedVehicles: VehicleCompatibilityType[];
  selectedCategory: string;
  maxPriceUSD: number;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc' | 'duration-desc';
}

interface TourFilterConsoleProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  availableDestinations: string[];
}

export const TourFilterConsole: React.FC<TourFilterConsoleProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  hasActiveFilters,
  availableDestinations,
}) => {
  const { formatPrice } = useCurrency();

  const categories = [
    { id: 'all', label: 'All Packages' },
    { id: 'cultural', label: 'Cultural & Heritage' },
    { id: 'adventure', label: 'Highland & Scenic' },
    { id: 'wildlife', label: 'Wildlife & Safari' },
    { id: 'beach', label: 'Coastal & Ocean' },
    { id: 'luxury', label: 'Grand Expeditions' },
  ];

  const durationOptions = [
    { id: 'all', label: 'Any Duration' },
    { id: 'short', label: '1–3 Days' },
    { id: 'medium', label: '4–7 Days' },
    { id: 'long', label: '8+ Days' },
  ];

  const vehicleOptions: { id: VehicleCompatibilityType; label: string; icon: string }[] = [
    { id: 'Sedan' as VehicleCompatibilityType, label: 'Sedan (1-3)', icon: '🚗' },
    { id: 'SUV' as VehicleCompatibilityType, label: 'Prado SUV (1-4)', icon: '🚙' },
    { id: 'Van' as VehicleCompatibilityType, label: 'Luxury Van (1-8)', icon: '🚐' },
    { id: 'Mini-coach' as VehicleCompatibilityType, label: 'Safari Cruiser (1-6)', icon: '🦁' },
  ];

  const toggleVehicle = (vehicle: VehicleCompatibilityType) => {
    const current = filters.selectedVehicles;
    if (current.includes(vehicle)) {
      onFilterChange(
        'selectedVehicles',
        current.filter((v) => v !== vehicle),
      );
    } else {
      onFilterChange('selectedVehicles', [...current, vehicle]);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
      <div className="p-5 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-md border border-[#e8e2d5] shadow-xl shadow-slate-900/5 space-y-5">
        {/* 1. Main Search & Dropdown Toolbar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-6 relative flex items-center">
            <input
              type="text"
              placeholder="Search by tour title, destination (Sigiriya, Kandy, Ella, Yala)..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#faf8f5] border border-[#e8e2d5] text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1c3829] focus:bg-white focus:ring-2 focus:ring-[#1c3829]/10 transition font-medium"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 inset-y-0 my-auto pointer-events-none" />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => onFilterChange('searchQuery', '')}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 absolute right-3 inset-y-0 my-auto h-5 w-5 flex items-center justify-center cursor-pointer"
                aria-label="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Destination Selector */}
          <div className="md:col-span-3 relative flex items-center">
            <MapPin className="w-4 h-4 text-[#ca9e48] absolute left-3.5 inset-y-0 my-auto pointer-events-none" />
            <select
              value={filters.selectedDestination}
              onChange={(e) => onFilterChange('selectedDestination', e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#faf8f5] border border-[#e8e2d5] text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#1c3829] cursor-pointer appearance-none"
            >
              <option value="all">All Destinations</option>
              {availableDestinations.map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Selector */}
          <div className="md:col-span-3 relative flex items-center">
            <ArrowUpDown className="w-4 h-4 text-[#ca9e48] absolute left-3.5 inset-y-0 my-auto pointer-events-none" />
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value as FilterState['sortBy'])}
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#faf8f5] border border-[#e8e2d5] text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#1c3829] cursor-pointer appearance-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-asc">Duration: Short to Long</option>
              <option value="duration-desc">Duration: Long to Short</option>
            </select>
          </div>
        </div>

        {/* 2. Category Chips Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c3829] mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-[#ca9e48]" />
            <span>Theme:</span>
          </span>
          {categories.map((cat) => {
            const isActive = filters.selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onFilterChange('selectedCategory', cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#1c3829] text-white shadow-sm'
                    : 'bg-[#faf8f5] text-slate-600 hover:bg-[#ece6d9] hover:text-[#1c1924] border border-[#e8e2d5]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3. Secondary Row: Duration, Vehicles, Price Slider */}
        <div className="pt-3 border-t border-[#f0e8d5] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Duration Chips */}
          <div className="lg:col-span-4 flex items-center flex-wrap gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c3829] mr-1 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#ca9e48]" />
              <span>Days:</span>
            </span>
            {durationOptions.map((dur) => {
              const isActive = filters.selectedDuration === dur.id;
              return (
                <button
                  key={dur.id}
                  type="button"
                  onClick={() => onFilterChange('selectedDuration', dur.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#1c3829] text-white shadow-sm'
                      : 'bg-[#faf8f5] text-slate-600 hover:bg-[#ece6d9] border border-[#e8e2d5]'
                  }`}
                >
                  {dur.label}
                </button>
              );
            })}
          </div>

          {/* Vehicle Compatibility Chips */}
          <div className="lg:col-span-5 flex items-center flex-wrap gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c3829] mr-1 flex items-center gap-1">
              <Car className="w-3 h-3 text-[#ca9e48]" />
              <span>Vehicle:</span>
            </span>
            {vehicleOptions.map((veh) => {
              const isSelected = filters.selectedVehicles.includes(veh.id);
              return (
                <button
                  key={veh.id}
                  type="button"
                  onClick={() => toggleVehicle(veh.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1c3829] text-white border-[#1c3829] shadow-sm'
                      : 'bg-[#faf8f5] border-[#e8e2d5] text-slate-700 hover:bg-[#ece6d9]'
                  }`}
                >
                  <span>{veh.icon}</span>
                  <span>{veh.label}</span>
                </button>
              );
            })}
          </div>

          {/* Price Range Slider */}
          <div className="lg:col-span-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 font-bold text-[#1c3829] text-[11px] uppercase tracking-wider">
                <DollarSign className="w-3 h-3 text-[#ca9e48]" />
                <span>Max Budget:</span>
              </span>
              <span className="font-extrabold text-[#1c1924] text-xs">
                {formatPrice(filters.maxPriceUSD)}
              </span>
            </div>
            <input
              type="range"
              min={200}
              max={2000}
              step={50}
              value={filters.maxPriceUSD}
              onChange={(e) => onFilterChange('maxPriceUSD', Number(e.target.value))}
              className="w-full accent-[#1c3829] cursor-pointer h-1.5 bg-slate-200 rounded-lg"
            />
          </div>
        </div>

        {/* 4. Active Filter Indicator & Reset */}
        {hasActiveFilters && (
          <div className="pt-2 border-t border-[#f0e8d5] flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">
              Filtered results active.
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-[#7a591e] hover:text-[#1c3829] font-bold cursor-pointer transition text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
