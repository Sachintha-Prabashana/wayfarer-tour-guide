import React from 'react';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

interface TourInclusionsExclusionsProps {
  included?: string[];
  excluded?: string[];
}

export const TourInclusionsExclusions: React.FC<TourInclusionsExclusionsProps> = ({
  included,
  excluded,
}) => {
  const validIncluded = (included || []).filter(
    (item) => typeof item === 'string' && item.trim().length > 0,
  );
  const validExcluded = (excluded || []).filter(
    (item) => typeof item === 'string' && item.trim().length > 0,
  );

  if (validIncluded.length === 0 && validExcluded.length === 0) {
    return null;
  }

  const hasBoth = validIncluded.length > 0 && validExcluded.length > 0;

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1b3829]">
          <ShieldCheck className="w-4 h-4 text-[#1b3829]" />
          <span>TRANSPARENCY GUARANTEE</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
          What's Included & What's Excluded
        </h2>
      </div>

      <div
        className={`grid gap-6 ${
          hasBoth ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {/* Included Column */}
        {validIncluded.length > 0 && (
          <div className="p-5 sm:p-6 rounded-2xl bg-[#1b3829]/5 border border-[#1b3829]/15 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-[#1b3829] border-b border-[#1b3829]/15 pb-3">
              <CheckCircle2 className="w-5 h-5 text-[#1b3829]" />
              <span>What is Included in Your Tour</span>
            </div>
            <ul className="space-y-3">
              {validIncluded.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1b3829] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Excluded Column */}
        {validExcluded.length > 0 && (
          <div className="p-5 sm:p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-rose-800 border-b border-rose-100 pb-3">
              <XCircle className="w-5 h-5 text-rose-500" />
              <span>What is Excluded</span>
            </div>
            <ul className="space-y-3">
              {validExcluded.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600"
                >
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
