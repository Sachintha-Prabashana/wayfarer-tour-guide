import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { AdminButton } from '@/components/admin/common/AdminButton';

export interface TourAdminFilterState {
  searchQuery: string;
  category: string;
  status: 'all' | 'published' | 'draft' | 'featured';
  duration: 'all' | '1-3' | '4-7' | '8-14' | '15+';
  vehicle: string;
  sortBy: 'newest' | 'price-low' | 'price-high' | 'duration-low' | 'duration-high' | 'title';
}

interface TourAdminFilterConsoleProps {
  filters: TourAdminFilterState;
  onChange: (newFilters: TourAdminFilterState) => void;
  onReset: () => void;
  totalFiltered: number;
  totalAvailable: number;
}

const CATEGORIES: { label: string; value: string }[] = [
  { label: 'All Categories', value: 'all' },
  { label: 'Cultural & Heritage', value: 'cultural' },
  { label: 'Wildlife & Safari', value: 'wildlife' },
  { label: 'Adventure & Trekking', value: 'adventure' },
  { label: 'Tropical Beach', value: 'beach' },
  { label: 'Luxury & VIP', value: 'luxury' },
  { label: 'Honeymoon Romantic', value: 'honeymoon' },
  { label: 'Family & Group', value: 'family' },
];

const VEHICLES: { label: string; value: string }[] = [
  { label: 'All Vehicle Options', value: 'all' },
  { label: 'Sedan (1-3 Pax)', value: 'Sedan' },
  { label: 'SUV (3-4 Pax)', value: 'SUV' },
  { label: 'Van (4-7 Pax)', value: 'Van' },
  { label: 'Mini-coach (8-14 Pax)', value: 'Mini-coach' },
];

export const TourAdminFilterConsole: React.FC<TourAdminFilterConsoleProps> = ({
  filters,
  onChange,
  onReset,
  totalFiltered,
  totalAvailable,
}) => {
  const handleUpdate = <K extends keyof TourAdminFilterState>(
    field: K,
    value: TourAdminFilterState[K],
  ) => {
    onChange({ ...filters, [field]: value });
  };

  const isFiltered =
    filters.searchQuery !== '' ||
    filters.category !== 'all' ||
    filters.status !== 'all' ||
    filters.duration !== 'all' ||
    filters.vehicle !== 'all' ||
    filters.sortBy !== 'newest';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            value={filters.searchQuery}
            onChange={(e) => handleUpdate('searchQuery', e.target.value)}
            placeholder="Search by package name, destination, highlights, or ID..."
            className="pl-9 pr-4 py-2 bg-slate-50/70 border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white"
          />
          {filters.searchQuery && (
            <button
              onClick={() => handleUpdate('searchQuery', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Counter and Reset */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end text-xs">
          <span className="font-semibold text-slate-500">
            Showing <strong className="text-[#1F1B26] font-bold">{totalFiltered}</strong> of{' '}
            {totalAvailable} packages
          </span>

          {isFiltered && (
            <AdminButton
              variant="outline"
              size="sm"
              icon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={onReset}
              className="h-8 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200"
            >
              Reset Filters
            </AdminButton>
          )}
        </div>
      </div>

      {/* Filter Selectors Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2 border-t border-slate-100">
        {/* Category */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleUpdate('category', e.target.value)}
            className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Visibility Status
          </label>
          <select
            value={filters.status}
            onChange={(e) =>
              handleUpdate('status', e.target.value as TourAdminFilterState['status'])
            }
            className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
          >
            <option value="all">All Statuses</option>
            <option value="published">🟢 Published (Active)</option>
            <option value="draft">🟡 Draft (Hidden)</option>
            <option value="featured">✨ Signature Featured</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Duration
          </label>
          <select
            value={filters.duration}
            onChange={(e) =>
              handleUpdate('duration', e.target.value as TourAdminFilterState['duration'])
            }
            className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
          >
            <option value="all">Any Duration</option>
            <option value="1-3">1 - 3 Days (Day / Short)</option>
            <option value="4-7">4 - 7 Days (Standard)</option>
            <option value="8-14">8 - 14 Days (Extended)</option>
            <option value="15+">15+ Days (Grand Circuit)</option>
          </select>
        </div>

        {/* Vehicle */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Vehicle Fleet
          </label>
          <select
            value={filters.vehicle}
            onChange={(e) => handleUpdate('vehicle', e.target.value)}
            className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
          >
            {VEHICLES.map((v) => (
              <option key={v.value} value={v.value}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Sort Order
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              handleUpdate('sortBy', e.target.value as TourAdminFilterState['sortBy'])
            }
            className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
          >
            <option value="newest">Recently Added</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="duration-low">Duration: Shortest</option>
            <option value="duration-high">Duration: Longest</option>
            <option value="title">Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
