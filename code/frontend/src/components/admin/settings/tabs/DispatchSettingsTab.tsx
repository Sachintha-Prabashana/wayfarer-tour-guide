import React, { useState } from 'react';
import { Save, Car, Mail, CheckCircle, Clock, Loader2 } from 'lucide-react';
import type { DispatchRules } from '@/types/settings.types';
import { useUpdateDispatchRulesMutation } from '@/hooks/queries/useSettingsQuery';
import { dispatchRulesSchema } from '@/validations/settings.schema';
import { validateInput } from '@/utils/validator';

interface DispatchSettingsTabProps {
  initialData?: DispatchRules;
}

const getInitialFormState = (initialData?: DispatchRules): DispatchRules => ({
  vehicleRequestExpiryHours: initialData?.vehicleRequestExpiryHours ?? 24,
  autoNotifyPartnersOnBooking: initialData?.autoNotifyPartnersOnBooking ?? true,
  autoSendVoucherOnPayment: initialData?.autoSendVoucherOnPayment ?? true,
  adminNotificationEmail: initialData?.adminNotificationEmail || 'ops@wayfarer.lk',
});

export const DispatchSettingsTab: React.FC<DispatchSettingsTabProps> = ({ initialData }) => {
  const [prevInitialData, setPrevInitialData] = useState(initialData);
  const [form, setForm] = useState<DispatchRules>(() => getInitialFormState(initialData));

  if (initialData !== prevInitialData) {
    setPrevInitialData(initialData);
    setForm(getInitialFormState(initialData));
  }

  const [errors, setErrors] = useState<Record<string, string>>({});
  const mutation = useUpdateDispatchRulesMutation();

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
    const result = validateInput(dispatchRulesSchema, form);
    if (!result.success) {
      setErrors(result.errors || {});
      return;
    }
    setErrors({});
    mutation.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">Dispatch & Concierge Automation</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Fleet partner response deadlines, automated voucher emails, and operational alerts.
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
            <Clock className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Vehicle Request Token Expiry (Hours)</span>
          </label>
          <input
            type="number"
            min="1"
            max="72"
            value={form.vehicleRequestExpiryHours}
            onChange={(e) => {
              setForm({ ...form, vehicleRequestExpiryHours: Number(e.target.value) });
              clearError('vehicleRequestExpiryHours');
            }}
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.vehicleRequestExpiryHours
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.vehicleRequestExpiryHours ? (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.vehicleRequestExpiryHours}</p>
          ) : (
            <p className="text-[11px] text-slate-400 mt-1">
              Time given to a chauffeured vehicle partner to accept or decline a tour assignment request.
            </p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Mail className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Operations & Dispatch Alert Recipient</span>
          </label>
          <input
            type="email"
            value={form.adminNotificationEmail || ''}
            onChange={(e) => {
              setForm({ ...form, adminNotificationEmail: e.target.value });
              clearError('adminNotificationEmail');
            }}
            placeholder="ops@wayfarer.lk"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.adminNotificationEmail
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.adminNotificationEmail ? (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.adminNotificationEmail}</p>
          ) : (
            <p className="text-[11px] text-slate-400 mt-1">
              Email destination for instant notifications on newly confirmed bookings and driver assignments.
            </p>
          )}
        </div>

        {/* Automation Toggles */}
        <div className="md:col-span-2 pt-4 border-t border-slate-100 space-y-4">
          <label className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 cursor-pointer hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={form.autoNotifyPartnersOnBooking}
              onChange={(e) => setForm({ ...form, autoNotifyPartnersOnBooking: e.target.checked })}
              className="mt-0.5 rounded text-[#8069BF] focus:ring-[#8069BF] w-4 h-4"
            />
            <div>
              <div className="text-xs font-bold text-[#1F1B26] flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-[#8069BF]" />
                <span>Auto-Dispatch Requests to Matched Fleet Partners</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Automatically generate unique secure dispatch tokens and email partner operators when a matching booking is confirmed.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 cursor-pointer hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={form.autoSendVoucherOnPayment}
              onChange={(e) => setForm({ ...form, autoSendVoucherOnPayment: e.target.checked })}
              className="mt-0.5 rounded text-[#8069BF] focus:ring-[#8069BF] w-4 h-4"
            />
            <div>
              <div className="text-xs font-bold text-[#1F1B26] flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Automatic Guest Voucher & Confirmation Dispatch</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Email the luxury itinerary PDF, emergency concierge contacts, and assigned guide details immediately upon deposit payment.
              </p>
            </div>
          </label>
        </div>
      </div>
    </form>
  );
};
