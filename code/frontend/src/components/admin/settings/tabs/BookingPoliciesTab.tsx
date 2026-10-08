import React, { useState } from 'react';
import { Save, Percent, Clock, DollarSign, CalendarCheck, ShieldAlert, Loader2 } from 'lucide-react';
import type { BookingPolicies } from '@/types/settings.types';
import { useUpdateBookingPoliciesMutation } from '@/hooks/queries/useSettingsQuery';
import { bookingPoliciesSchema } from '@/validations/settings.schema';
import { validateInput } from '@/utils/validator';

interface BookingPoliciesTabProps {
  initialData?: BookingPolicies;
}

const getInitialFormState = (initialData?: BookingPolicies): BookingPolicies => ({
  depositPercentage: initialData?.depositPercentage ?? 20,
  quoteExpiryDays: initialData?.quoteExpiryDays ?? 7,
  minAdvanceBookingHours: initialData?.minAdvanceBookingHours ?? 24,
  taxPercentage: initialData?.taxPercentage ?? 18,
  tourismLevyPercentage: initialData?.tourismLevyPercentage ?? 1,
  defaultCurrency: initialData?.defaultCurrency || 'USD',
  supportedCurrencies: initialData?.supportedCurrencies || ['USD', 'LKR', 'EUR', 'GBP', 'AUD'],
  freeCancellationDaysThreshold: initialData?.freeCancellationDaysThreshold ?? 14,
});

export const BookingPoliciesTab: React.FC<BookingPoliciesTabProps> = ({ initialData }) => {
  const [prevInitialData, setPrevInitialData] = useState(initialData);
  const [form, setForm] = useState<BookingPolicies>(() => getInitialFormState(initialData));

  if (initialData !== prevInitialData) {
    setPrevInitialData(initialData);
    setForm(getInitialFormState(initialData));
  }

  const [errors, setErrors] = useState<Record<string, string>>({});
  const mutation = useUpdateBookingPoliciesMutation();

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateInput(bookingPoliciesSchema, form);
    if (!result.success) {
      setErrors(result.errors || {});
      return;
    }
    setErrors({});
    mutation.mutate(form);
  };

  const handleCurrencyToggle = (curr: string) => {
    let updated: string[];
    if (form.supportedCurrencies.includes(curr)) {
      if (form.supportedCurrencies.length === 1) return; // Prevent removing all
      updated = form.supportedCurrencies.filter((c) => c !== curr);
    } else {
      updated = [...form.supportedCurrencies, curr];
    }
    setForm({ ...form, supportedCurrencies: updated });
    clearError('supportedCurrencies');
  };

  const allAvailableCurrencies = ['USD', 'LKR', 'EUR', 'GBP', 'AUD', 'CAD', 'JPY', 'SGD', 'AED'];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">Booking & Financial Policies</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Deposit requirements, automatic quote validity duration, taxes, and multi-currency controls.
          </p>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#8069BF] hover:bg-[#6752A5] text-white text-xs font-bold shadow-xs transition cursor-pointer disabled:opacity-50"
        >
          {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Percent className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Booking Confirmation Deposit (%)</span>
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              max="100"
              value={form.depositPercentage}
              onChange={(e) => {
                setForm({ ...form, depositPercentage: Number(e.target.value) });
                clearError('depositPercentage');
              }}
              className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
                errors.depositPercentage
                  ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                  : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
              }`}
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-slate-400">%</span>
          </div>
          {errors.depositPercentage ? (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.depositPercentage}</p>
          ) : (
            <p className="text-[11px] text-slate-400 mt-1">Percentage required from guest to confirm custom tour quotation.</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>Custom Quote Validity / Expiry (Days)</span>
          </label>
          <input
            type="number"
            min="1"
            max="60"
            value={form.quoteExpiryDays}
            onChange={(e) => {
              setForm({ ...form, quoteExpiryDays: Number(e.target.value) });
              clearError('quoteExpiryDays');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.quoteExpiryDays
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.quoteExpiryDays ? (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.quoteExpiryDays}</p>
          ) : (
            <p className="text-[11px] text-slate-400 mt-1">Number of days before an issued quote expires automatically.</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Minimum Advance Booking Notice (Hours)</span>
          </label>
          <input
            type="number"
            min="1"
            max="168"
            value={form.minAdvanceBookingHours}
            onChange={(e) => {
              setForm({ ...form, minAdvanceBookingHours: Number(e.target.value) });
              clearError('minAdvanceBookingHours');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.minAdvanceBookingHours
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.minAdvanceBookingHours && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.minAdvanceBookingHours}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
            <span>Free Cancellation Window (Days before start)</span>
          </label>
          <input
            type="number"
            min="0"
            max="60"
            value={form.freeCancellationDaysThreshold}
            onChange={(e) => {
              setForm({ ...form, freeCancellationDaysThreshold: Number(e.target.value) });
              clearError('freeCancellationDaysThreshold');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.freeCancellationDaysThreshold
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.freeCancellationDaysThreshold && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.freeCancellationDaysThreshold}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Percent className="w-3.5 h-3.5 text-slate-500" />
            <span>Government VAT / Statutory Tax (%)</span>
          </label>
          <input
            type="number"
            min="0"
            max="50"
            value={form.taxPercentage}
            onChange={(e) => {
              setForm({ ...form, taxPercentage: Number(e.target.value) });
              clearError('taxPercentage');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.taxPercentage
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.taxPercentage && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.taxPercentage}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Percent className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>Tourism Development Levy (TDL %)</span>
          </label>
          <input
            type="number"
            min="0"
            max="10"
            value={form.tourismLevyPercentage}
            onChange={(e) => {
              setForm({ ...form, tourismLevyPercentage: Number(e.target.value) });
              clearError('tourismLevyPercentage');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.tourismLevyPercentage
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.tourismLevyPercentage && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.tourismLevyPercentage}</p>
          )}
        </div>

        {/* Currency Switcher */}
        <div className="md:col-span-2 pt-3 border-t border-slate-100">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span>Supported Guest Currencies</span>
          </label>
          {errors.supportedCurrencies && (
            <p className="text-[11px] text-rose-500 font-medium mb-2">{errors.supportedCurrencies}</p>
          )}
          <div className="flex flex-wrap gap-2">
            {allAvailableCurrencies.map((curr) => {
              const isSelected = form.supportedCurrencies.includes(curr);
              return (
                <button
                  key={curr}
                  type="button"
                  onClick={() => handleCurrencyToggle(curr)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#1F1B26] text-[#C9A74D] border-[#1F1B26]'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {curr}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </form>
  );
};
