import React from 'react';
import type { TourPackage, TourCategory } from '@/types/tour';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { FormMessage } from '@/components/ui/FormMessage';
import { Sparkles, DollarSign, Tag, Layers } from 'lucide-react';

interface GeneralPricingFormProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
  errors?: Record<string, string>;
}

const CATEGORIES: { label: string; value: TourCategory }[] = [
  { label: 'Cultural & Heritage', value: 'cultural' },
  { label: 'Wildlife & Safari', value: 'wildlife' },
  { label: 'Adventure & Trekking', value: 'adventure' },
  { label: 'Tropical Beach & Ocean', value: 'beach' },
  { label: 'Luxury & VIP', value: 'luxury' },
  { label: 'Honeymoon Romantic', value: 'honeymoon' },
  { label: 'Family & Group', value: 'family' },
];

const PRESET_BADGES = [
  'Signature',
  'Bestseller',
  'High Demand',
  'Luxury VIP',
  'Romantic Special',
  'Eco Scenic',
  'Family Choice',
];

export const GeneralPricingForm: React.FC<GeneralPricingFormProps> = ({ formData, onChange, errors }) => {
  const handleDaysChange = (valStr: string) => {
    if (valStr === '') {
      onChange({ durationDays: undefined });
      return;
    }
    const validDays = Math.max(1, Number(valStr));
    const defaultNights = validDays > 1 ? validDays - 1 : 0;
    onChange({
      durationDays: validDays,
      durationNights: formData.durationNights !== undefined ? formData.durationNights : defaultNights,
    });
  };

  const handleMetricsChange = (field: string, val: string) => {
    onChange({
      quickMetrics: {
        pace: formData.quickMetrics?.pace || 'Curated Leisure Pace',
        groupType: formData.quickMetrics?.groupType || 'Private Luxury Group',
        accommodations: formData.quickMetrics?.accommodations || '4★ & 5★ Boutique Stays',
        bestSeason: formData.quickMetrics?.bestSeason || 'Year-Round (All Seasons)',
        totalDistance: formData.quickMetrics?.totalDistance || '~450 km Scenic Drive',
        language: formData.quickMetrics?.language || 'English Licensed Chauffeur',
        ...formData.quickMetrics,
        [field]: val,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Basic Package Identity */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center font-bold">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Package Identity & Classification
            </h3>
            <p className="text-xs text-slate-500">
              Core tour title, category, promotional badge, and guest description.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Tour Title */}
          <div className="md:col-span-2 space-y-1.5">
            <Label required>Tour Title</Label>
            <Input
              value={formData.title}
              onChange={(e) => onChange({ title: e.target.value })}
              error={Boolean(errors?.title)}
              placeholder="e.g., The Ceylon Tea Mist & Cultural Highlands"
              className="text-sm font-semibold rounded-xl bg-slate-50/70 focus:bg-white"
            />
            <FormMessage error={errors?.title} />
          </div>

          {/* Subtitle / Hook */}
          <div className="md:col-span-2 space-y-1.5">
            <Label>Short Subtitle / Tagline</Label>
            <Input
              value={formData.subtitle || ''}
              onChange={(e) => onChange({ subtitle: e.target.value })}
              placeholder="e.g., Explore Ancient UNESCO Kingdoms, Tea Estates & Scenic Railways"
              className="text-xs sm:text-sm rounded-xl bg-slate-50/70 focus:bg-white"
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Primary Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                onChange({
                  category: e.target.value as TourCategory,
                  categoryLabel: CATEGORIES.find((c) => c.value === e.target.value)?.label.split(
                    ' (',
                  )[0],
                })
              }
              className="w-full text-xs sm:text-sm font-semibold bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Badge */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">Promotional Badge</label>
            <div className="flex gap-2">
              <Input
                value={formData.badge || ''}
                onChange={(e) => onChange({ badge: e.target.value })}
                placeholder="e.g., Signature / Bestseller"
                className="text-xs sm:text-sm rounded-xl bg-slate-50/70 focus:bg-white flex-1"
              />
            </div>
            {/* Quick Badge Pills */}
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {PRESET_BADGES.map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => onChange({ badge: b })}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md border transition ${
                    formData.badge === b
                      ? 'bg-[#C9A74D] text-[#1F1B26] border-[#C9A74D]'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Long Text */}
          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Detailed Tour Overview & Storytelling
            </label>
            <textarea
              rows={4}
              value={formData.overview || ''}
              onChange={(e) => onChange({ overview: e.target.value })}
              placeholder="Provide a captivating description of what makes this luxury Sri Lanka voyage special..."
              className="w-full text-xs sm:text-sm font-normal p-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF] focus:bg-white resize-y"
            />
          </div>
        </div>
      </div>

      {/* Pricing, Duration & Visibility */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Pricing, Duration & Live Status
            </h3>
            <p className="text-xs text-slate-500">
              Set standard price, schedule length, and publish status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Base Price USD */}
          <div className="space-y-1.5">
            <Label required>Base Price (USD $)</Label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                $
              </span>
              <Input
                type="number"
                min="0"
                step="10"
                value={
                  formData.basePrice !== undefined && formData.basePrice !== null
                    ? formData.basePrice
                    : formData.priceUSD !== undefined && formData.priceUSD !== null
                      ? formData.priceUSD
                      : ''
                }
                onChange={(e) => {
                  const val = e.target.value === '' ? undefined : Number(e.target.value);
                  onChange({ priceUSD: val, basePrice: val });
                }}
                placeholder="e.g. 450"
                error={Boolean(errors?.basePrice || errors?.priceUSD)}
                className="pl-8 text-sm font-bold rounded-xl bg-slate-50/70 focus:bg-white"
              />
            </div>
            <FormMessage error={errors?.basePrice || errors?.priceUSD} />
            <p className="text-[10px] text-slate-500">Estimated per guest / vehicle baseline</p>
          </div>

          {/* Duration Days */}
          <div className="space-y-1.5">
            <Label required>Duration (Days)</Label>
            <Input
              type="number"
              min="1"
              max="60"
              value={formData.durationDays !== undefined && formData.durationDays !== null ? formData.durationDays : ''}
              onChange={(e) => handleDaysChange(e.target.value)}
              placeholder="e.g. 5"
              error={Boolean(errors?.durationDays)}
              className="text-sm font-bold rounded-xl bg-slate-50/70 focus:bg-white"
            />
            <FormMessage error={errors?.durationDays} />
          </div>

          {/* Duration Nights */}
          <div className="space-y-1.5">
            <Label>Duration (Nights)</Label>
            <Input
              type="number"
              min="0"
              max="60"
              value={formData.durationNights !== undefined && formData.durationNights !== null ? formData.durationNights : ''}
              onChange={(e) => onChange({ durationNights: e.target.value === '' ? undefined : Number(e.target.value) })}
              placeholder="e.g. 4"
              error={Boolean(errors?.durationNights)}
              className="text-sm font-bold rounded-xl bg-slate-50/70 focus:bg-white"
            />
            <FormMessage error={errors?.durationNights} />
          </div>

          {/* Rating */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">Customer Rating</label>
            <Input
              type="number"
              min="1.0"
              max="5.0"
              step="0.05"
              value={formData.rating !== undefined && formData.rating !== null ? formData.rating : ''}
              onChange={(e) => onChange({ rating: e.target.value === '' ? undefined : Number(e.target.value) })}
              placeholder="e.g. 5.0"
              className="text-sm font-bold rounded-xl bg-slate-50/70 focus:bg-white"
            />
          </div>
        </div>

        {/* Toggles Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          {/* Publish / Unpublish Toggle */}
          <div
            onClick={() => onChange({ isPublished: formData.isPublished === false ? true : false })}
            className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
              formData.isPublished !== false
                ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900'
                : 'bg-amber-50/60 border-amber-300 text-amber-900'
            }`}
          >
            <div>
              <div className="text-xs font-extrabold font-outfit">
                {formData.isPublished !== false
                  ? '🟢 Published (Visible to Public)'
                  : '🟡 Draft (Hidden from Public)'}
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                {formData.isPublished !== false
                  ? 'Guests can discover and book this package online.'
                  : 'Only administrators can preview and edit this package.'}
              </div>
            </div>
            <div
              className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                formData.isPublished !== false ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  formData.isPublished !== false ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
          </div>

          {/* Featured Spotlight Toggle */}
          <div
            onClick={() => onChange({ featured: !formData.featured })}
            className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
              formData.featured
                ? 'bg-[#C9A74D]/10 border-[#C9A74D]/50 text-[#8F7425]'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div>
              <div className="text-xs font-extrabold font-outfit flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A74D]" />
                <span>
                  {formData.featured ? 'Featured Signature Tour' : 'Standard Catalog Tour'}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Spotlight on Homepage hero recommendations.
              </div>
            </div>
            <div
              className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                formData.featured ? 'bg-[#C9A74D]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  formData.featured ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metrics Bar Setup */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Quick Travel Specs & Key Metrics
            </h3>
            <p className="text-xs text-slate-500">
              Informative badges shown at the top of the guest itinerary view.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">Travel Pace</label>
            <Input
              value={formData.quickMetrics?.pace || ''}
              onChange={(e) => handleMetricsChange('pace', e.target.value)}
              placeholder="e.g. Balanced Leisure & Exploration"
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">
              Group Compatibility
            </label>
            <Input
              value={formData.quickMetrics?.groupType || ''}
              onChange={(e) => handleMetricsChange('groupType', e.target.value)}
              placeholder="e.g. Couples, Families, VIP Solo"
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">
              Accommodations Standard
            </label>
            <Input
              value={formData.quickMetrics?.accommodations || ''}
              onChange={(e) => handleMetricsChange('accommodations', e.target.value)}
              placeholder="e.g. 4★ & 5★ Luxury Boutique Stays"
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">Best Travel Season</label>
            <Input
              value={formData.quickMetrics?.bestSeason || ''}
              onChange={(e) => handleMetricsChange('bestSeason', e.target.value)}
              placeholder="e.g. October to April (High Season)"
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">
              Approx Total Driving Distance
            </label>
            <Input
              value={formData.quickMetrics?.totalDistance || ''}
              onChange={(e) => handleMetricsChange('totalDistance', e.target.value)}
              placeholder="e.g. ~480 km Total Route"
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-600">
              Guide & Chauffeur Language
            </label>
            <Input
              value={formData.quickMetrics?.language || ''}
              onChange={(e) => handleMetricsChange('language', e.target.value)}
              placeholder="e.g. English (German/French on request)"
              className="text-xs rounded-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
