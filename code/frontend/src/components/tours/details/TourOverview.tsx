import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface TourOverviewProps {
  overview?: string;
  highlights?: string[];
}

export const TourOverview: React.FC<TourOverviewProps> = ({ overview, highlights }) => {
  const hasOverview = typeof overview === 'string' && overview.trim().length > 0;
  const validHighlights = (highlights || []).filter(
    (h) => typeof h === 'string' && h.trim().length > 0,
  );

  if (!hasOverview && validHighlights.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      {/* Curator Story Section */}
      {hasOverview && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C9A74D]">
            <Sparkles className="w-4 h-4 text-[#C9A74D]" />
            <span>Curator's Journey Story</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
            Experience Highlights & Executive Overview
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">
            {overview}
          </p>
        </div>
      )}

      {/* Key Highlights Grid */}
      {validHighlights.length > 0 && (
        <div
          className={`space-y-4 ${
            hasOverview ? 'pt-4 border-t border-slate-100' : ''
          }`}
        >
          <h3 className="text-base font-bold text-[#1F1B26] flex items-center gap-2">
            <span>What Makes This Journey Extraordinary</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {validHighlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#faf8f5] border border-slate-200/70 hover:border-[#8069bf]/40 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C9A74D] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
