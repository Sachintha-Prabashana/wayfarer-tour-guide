import React, { useMemo } from 'react';
import { Search, ArrowUpDown, X, Filter, Car, MapPin, DollarSign, Calendar } from 'lucide-react';
import type { VehicleCompatibilityType } from '@/types/tour';
import { usePublicVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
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
  const { data: dbVehicleTypes = [] } = usePublicVehicleTypesQuery();

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'cultural', label: 'Cultural & Heritage' },
    { id: 'adventure', label: 'Highland Adventure' },
    { id: 'wildlife', label: 'Wildlife & Safari' },
    { id: 'honeymoon', label: 'Honeymoon Special' },
    { id: 'family', label: 'Family & Group' },
    { id: 'beach', label: 'Coastal Retreat' },
    { id: 'luxury', label: 'Signature Grand' },
  ];

  const durationOptions = [
    { id: 'all', label: 'Any Duration' },
    { id: 'single-day', label: 'Single-Day (1 Day)' },
    { id: 'short', label: '2–3 Days' },
    { id: 'medium', label: '4–7 Days' },
    { id: 'long', label: '8+ Days' },
  ];

  const vehicleOptions = useMemo(() => {
    if (dbVehicleTypes.length > 0) {
      return dbVehicleTypes.map((v) => ({
        id: v.name as VehicleCompatibilityType,
        label: `${v.name} (1-${v.capacity} Pax)`,
        icon: v.capacity >= 8 ? '🚌' : v.capacity >= 5 ? '🚐' : '🚗',
      }));
    }
    return [
      { id: 'Sedan' as VehicleCompatibilityType, label: 'Sedan (1-3 Pax)', icon: '🚗' },
      { id: 'SUV' as VehicleCompatibilityType, label: 'SUV (1-4 Pax)', icon: '🚙' },
      { id: 'Van' as VehicleCompatibilityType, label: 'Luxury Van (1-7 Pax)', icon: '🚐' },
      { id: 'Mini-coach' as VehicleCompatibilityType, label: 'Mini-Coach (8+ Pax)', icon: '🚌' },
    ];
  }, [dbVehicleTypes]);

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
      <div className="p-5 sm:p-7 rounded-3xl bg-white border border-[#e5dfeb] shadow-xl shadow-slate-900/5 space-y-6">
        {/* Top Control Bar: Search Input + Sort Dropdown */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Quick Search Input */}
          <div className="relative flex-1 w-full flex items-center">
            <input
              type="text"
              placeholder="Search by tour title, destination (Kandy, Ella, Galle, Sigiriya), or keywords..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ca9e48] focus:bg-white focus:ring-2 focus:ring-[#ca9e48]/20 transition"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-4 inset-y-0 my-auto pointer-events-none" />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => onFilterChange('searchQuery', '')}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 absolute right-3.5 inset-y-0 my-auto h-6 w-6 flex items-center justify-center cursor-pointer"
                aria-label="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Destination Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
            <MapPin className="w-4 h-4 text-[#ca9e48] shrink-0 hidden sm:block" />
            <select
              value={filters.selectedDestination}
              onChange={(e) => onFilterChange('selectedDestination', e.target.value)}
              className="w-full md:w-48 px-3.5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#ca9e48] cursor-pointer"
            >
              <option value="all">All Destinations</option>
              {availableDestinations.map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
            <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value as FilterState['sortBy'])}
              className="w-full md:w-52 px-3.5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#ca9e48] cursor-pointer"
            >
              <option value="recommended">Sort: Popularity / Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-asc">Duration: Short to Long</option>
              <option value="duration-desc">Duration: Long to Short</option>
            </select>
          </div>
        </div>

        {/* Categories Chips */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#ca9e48]" />
            <span>Package Category</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = filters.selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onFilterChange('selectedCategory', cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#1b3829] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Filter Grid: Duration + Vehicle Compatibility + Price Slider */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Duration Filter */}
          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Duration Filter</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {durationOptions.map((dur) => {
                const isActive = filters.selectedDuration === dur.id;
                return (
                  <button
                    key={dur.id}
                    type="button"
                    onClick={() => onFilterChange('selectedDuration', dur.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      isActive
                        ? 'bg-[#ca9e48] text-[#1b3829] font-bold shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                    }`}
                  >
                    {dur.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vehicle Compatibility Filter */}
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Car className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Vehicle Type Compatibility</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {vehicleOptions.map((veh) => {
                const isSelected = filters.selectedVehicles.includes(veh.id);
                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => toggleVehicle(veh.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition border cursor-pointer ${
                      isSelected
                        ? 'bg-[#8069bf] text-white border-[#8069bf] shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{veh.icon}</span>
                    <span>{veh.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="lg:col-span-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 font-semibold text-slate-500 uppercase tracking-wider">
                <DollarSign className="w-3.5 h-3.5 text-[#ca9e48]" />
                <span>Max Price</span>
              </span>
              <span className="font-bold text-[#1b3829] text-xs">
                Up to {formatPrice(filters.maxPriceUSD)}
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={2000}
              step={50}
              value={filters.maxPriceUSD}
              onChange={(e) => onFilterChange('maxPriceUSD', Number(e.target.value))}
              className="w-full accent-[#ca9e48] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{formatPrice(100)}</span>
              <span>{formatPrice(2000)}+</span>
            </div>
          </div>
        </div>

        {/* Active Filters Summary & Reset Button */}
        {hasActiveFilters && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">
              Filters applied. Adjust criteria or reset to view all tours.
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-[#ca9e48] hover:text-[#b88f3a] font-bold cursor-pointer underline underline-offset-2"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
