import React from 'react';
import { Compass, RotateCcw } from 'lucide-react';

interface TourEmptyStateProps {
  onResetFilters: () => void;
}

export const TourEmptyState: React.FC<TourEmptyStateProps> = ({ onResetFilters }) => {
  return (
    <div className="py-20 text-center space-y-5 rounded-3xl bg-white border border-[#e8e2d5] p-8 max-w-2xl mx-auto shadow-xs">
      <div className="w-16 h-16 rounded-full bg-[#faf6eb] text-[#7a591e] flex items-center justify-center mx-auto text-2xl shadow-inner">
        <Compass className="w-8 h-8 text-[#ca9e48] animate-pulse" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-slate-900">No tours found matching your search</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto font-light leading-relaxed">
          We couldn't find any tours matching your exact combination of search keywords,
          destinations, vehicle preferences, or budget range.
        </p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1c3829] hover:bg-[#14291e] text-white font-bold text-xs shadow-md transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#ca9e48]" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
};
