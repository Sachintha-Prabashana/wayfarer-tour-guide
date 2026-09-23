import React, { useState } from 'react';
import type { TourPackage } from '@/types/tour';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CheckCircle, XCircle, Sparkles, Plus, Trash2 } from 'lucide-react';

interface InclusionsExclusionsEditorProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
}

const PRESET_INCLUSIONS = [
  'Private Luxury AC Vehicle with dedicated licensed Tourist Driver Guide',
  'All fuel, expressway tolls, parking fees, and driver allowances',
  'Curated 4-Star & 5-Star Boutique Hotel Stays with daily breakfast',
  'Reserved First-Class / Observation train tickets (Kandy to Ella)',
  'All government taxes, tourism surcharges, and heritage site permits',
  '24/7 Dedicated Concierge Support & Real-Time WhatsApp Dispatch',
  'Complimentary mineral water and chilled towels during road transfers',
];

const PRESET_EXCLUSIONS = [
  'International flight tickets & Sri Lanka tourist visa (ETA)',
  'Personal expenses, laundry, telephone calls, and mini-bar charges',
  'Alcoholic beverages and special premium drinks',
  'Optional photography / videography permits at specific monuments',
  'Personal travel and medical insurance',
  'Discretionary tips & gratuities for chauffeurs, guides, and hotel staff',
];

const PRESET_HIGHLIGHTS = [
  'Climb the UNESCO World Heritage Sigiriya 5th-Century Lion Rock Fortress',
  'Sacred evening blessing ceremony at Kandy Temple of the Sacred Tooth Relic',
  'Iconic observation train ride through misty Ceylon Tea Highlands & Valleys',
  'Walk along the colonial Nine Arch Bridge & Little Adam\'s Peak sunset summit',
  'Thrilling open-top 4x4 Jeep Safari searching for elusive leopards in Yala',
  'Stroll through the 17th-century Dutch colonial ramparts of Galle Fort',
];

export const InclusionsExclusionsEditor: React.FC<InclusionsExclusionsEditorProps> = ({
  formData,
  onChange,
}) => {
  const [highlightInput, setHighlightInput] = useState('');
  const [includedInput, setIncludedInput] = useState('');
  const [excludedInput, setExcludedInput] = useState('');

  const highlights = formData.highlights || [];
  const included = formData.included || [];
  const excluded = formData.excluded || [];

  // Highlights handlers
  const handleAddHighlight = (text?: string) => {
    const val = (text || highlightInput).trim();
    if (!val || highlights.includes(val)) return;
    onChange({ highlights: [...highlights, val] });
    if (!text) setHighlightInput('');
  };

  const handleRemoveHighlight = (idx: number) => {
    onChange({ highlights: highlights.filter((_, i) => i !== idx) });
  };

  // Included handlers
  const handleAddIncluded = (text?: string) => {
    const val = (text || includedInput).trim();
    if (!val || included.includes(val)) return;
    onChange({ included: [...included, val] });
    if (!text) setIncludedInput('');
  };

  const handleRemoveIncluded = (idx: number) => {
    onChange({ included: included.filter((_, i) => i !== idx) });
  };

  // Excluded handlers
  const handleAddExcluded = (text?: string) => {
    const val = (text || excludedInput).trim();
    if (!val || excluded.includes(val)) return;
    onChange({ excluded: [...excluded, val] });
    if (!text) setExcludedInput('');
  };

  const handleRemoveExcluded = (idx: number) => {
    onChange({ excluded: excluded.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-6">
      {/* Tour Key Highlights */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Tour Key Highlights ({highlights.length} Items)
            </h3>
            <p className="text-xs text-slate-500">
              Bulleted feature points shown in the top summary section of the package page.
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={highlightInput}
            onChange={(e) => setHighlightInput(e.target.value)}
            placeholder="Type a highlight and press Enter..."
            className="text-xs rounded-xl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddHighlight();
              }
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddHighlight()}
            className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shrink-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add Highlight
          </Button>
        </div>

        {/* List */}
        <div className="space-y-2">
          {highlights.map((hl, idx) => (
            <div
              key={`hl-${idx}`}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs text-slate-800"
            >
              <div className="flex items-start gap-2 min-w-0">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A74D] shrink-0 mt-0.5" />
                <span className="font-medium">{hl}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveHighlight(idx)}
                className="text-slate-400 hover:text-rose-600 p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Presets */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Suggested Sri Lanka Highlights (Click to add)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_HIGHLIGHTS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleAddHighlight(item)}
                disabled={highlights.includes(item)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border text-left transition ${
                  highlights.includes(item)
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#8069BF] hover:bg-slate-50'
                }`}
              >
                + {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* What's Included */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              What's Included in Package ({included.length} Items)
            </h3>
            <p className="text-xs text-slate-500">
              Clear list of inclusions guaranteeing zero surprise charges for travelers.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Input
            value={includedInput}
            onChange={(e) => setIncludedInput(e.target.value)}
            placeholder="e.g. Private chauffeur guide, hotel stays, fuel allowances..."
            className="text-xs rounded-xl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddIncluded();
              }
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddIncluded()}
            className="rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shrink-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add Inclusion
          </Button>
        </div>

        <div className="space-y-2">
          {included.map((inc, idx) => (
            <div
              key={`inc-${idx}`}
              className="p-3 rounded-xl bg-emerald-50/40 border border-emerald-200 flex items-center justify-between gap-3 text-xs text-slate-800"
            >
              <div className="flex items-start gap-2 min-w-0">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium">{inc}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveIncluded(idx)}
                className="text-slate-400 hover:text-rose-600 p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Inclusions Presets */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Standard Inclusions (Click to add)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_INCLUSIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleAddIncluded(item)}
                disabled={included.includes(item)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border text-left transition ${
                  included.includes(item)
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30'
                }`}
              >
                + {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* What's Excluded */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <XCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              What's Excluded ({excluded.length} Items)
            </h3>
            <p className="text-xs text-slate-500">
              Items not covered in the package baseline price.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Input
            value={excludedInput}
            onChange={(e) => setExcludedInput(e.target.value)}
            placeholder="e.g. International flights, personal expenses..."
            className="text-xs rounded-xl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddExcluded();
              }
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={() => handleAddExcluded()}
            className="rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white shrink-0"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add Exclusion
          </Button>
        </div>

        <div className="space-y-2">
          {excluded.map((exc, idx) => (
            <div
              key={`exc-${idx}`}
              className="p-3 rounded-xl bg-rose-50/40 border border-rose-200 flex items-center justify-between gap-3 text-xs text-slate-800"
            >
              <div className="flex items-start gap-2 min-w-0">
                <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                <span className="font-medium">{exc}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveExcluded(idx)}
                className="text-slate-400 hover:text-rose-600 p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Exclusions Presets */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Standard Exclusions (Click to add)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_EXCLUSIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleAddExcluded(item)}
                disabled={excluded.includes(item)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border text-left transition ${
                  excluded.includes(item)
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-rose-400 hover:bg-rose-50/30'
                }`}
              >
                + {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
