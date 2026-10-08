import React, { useState } from 'react';
import { Save, Building2, Phone, MessageSquare, Mail, MapPin, Globe, Shield, Clock, Loader2 } from 'lucide-react';
import type { AgencyProfile } from '@/types/settings.types';
import { useUpdateAgencyProfileMutation } from '@/hooks/queries/useSettingsQuery';
import { agencyProfileSchema } from '@/validations/settings.schema';
import { validateInput } from '@/utils/validator';

interface AgencyProfileTabProps {
  initialData?: AgencyProfile;
}

const getInitialFormState = (initialData?: AgencyProfile): AgencyProfile => ({
  companyName: initialData?.companyName || '',
  tagline: initialData?.tagline || '',
  sltdaLicenseNo: initialData?.sltdaLicenseNo || '',
  primaryPhone: initialData?.primaryPhone || '',
  whatsappNumber: initialData?.whatsappNumber || '',
  inquiryEmail: initialData?.inquiryEmail || '',
  supportEmail: initialData?.supportEmail || '',
  officeAddress: initialData?.officeAddress || '',
  businessHours: initialData?.businessHours || '',
  instagramUrl: initialData?.instagramUrl || '',
  tripAdvisorUrl: initialData?.tripAdvisorUrl || '',
});

export const AgencyProfileTab: React.FC<AgencyProfileTabProps> = ({ initialData }) => {
  const [prevInitialData, setPrevInitialData] = useState(initialData);
  const [form, setForm] = useState<AgencyProfile>(() => getInitialFormState(initialData));

  if (initialData !== prevInitialData) {
    setPrevInitialData(initialData);
    setForm(getInitialFormState(initialData));
  }

  const [errors, setErrors] = useState<Record<string, string>>({});
  const mutation = useUpdateAgencyProfileMutation();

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
    const result = validateInput(agencyProfileSchema, form);
    if (!result.success) {
      setErrors(result.errors || {});
      return;
    }
    setErrors({});
    mutation.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header & Submit Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">Agency & Concierge Identity</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Public brand identity, official SLTDA accreditation, and primary guest communication touchpoints.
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

      {/* Grid Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Company Legal Name</span>
          </label>
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => {
              setForm({ ...form, companyName: e.target.value });
              clearError('companyName');
            }}
            placeholder="e.g. Wayfarer Ceylon Private Ltd"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.companyName
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.companyName && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Shield className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>SLTDA License / Tourism Registration No</span>
          </label>
          <input
            type="text"
            value={form.sltdaLicenseNo}
            onChange={(e) => {
              setForm({ ...form, sltdaLicenseNo: e.target.value });
              clearError('sltdaLicenseNo');
            }}
            placeholder="e.g. SLTDA/SQA/PRO/01294"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.sltdaLicenseNo
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.sltdaLicenseNo && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.sltdaLicenseNo}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Phone className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Primary Contact Phone</span>
          </label>
          <input
            type="text"
            value={form.primaryPhone}
            onChange={(e) => {
              setForm({ ...form, primaryPhone: e.target.value });
              clearError('primaryPhone');
            }}
            placeholder="+94 77 123 4567"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.primaryPhone
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.primaryPhone && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.primaryPhone}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp Concierge Hotline</span>
          </label>
          <input
            type="text"
            value={form.whatsappNumber}
            onChange={(e) => {
              setForm({ ...form, whatsappNumber: e.target.value });
              clearError('whatsappNumber');
            }}
            placeholder="+94 77 123 4567"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.whatsappNumber
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.whatsappNumber && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.whatsappNumber}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Mail className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Guest Inquiries Email</span>
          </label>
          <input
            type="email"
            value={form.inquiryEmail}
            onChange={(e) => {
              setForm({ ...form, inquiryEmail: e.target.value });
              clearError('inquiryEmail');
            }}
            placeholder="concierge@wayfarer.lk"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.inquiryEmail
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.inquiryEmail && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.inquiryEmail}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Mail className="w-3.5 h-3.5 text-slate-500" />
            <span>Support & Claims Email</span>
          </label>
          <input
            type="email"
            value={form.supportEmail}
            onChange={(e) => {
              setForm({ ...form, supportEmail: e.target.value });
              clearError('supportEmail');
            }}
            placeholder="support@wayfarer.lk"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.supportEmail
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.supportEmail && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.supportEmail}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Globe className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>Brand Tagline / Slogan</span>
          </label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => {
              setForm({ ...form, tagline: e.target.value });
              clearError('tagline');
            }}
            placeholder="Bespoke Sri Lankan Journeys & Chauffeured Travel"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.tagline
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.tagline && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.tagline}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span>Head Office & Operations Desk Address</span>
          </label>
          <input
            type="text"
            value={form.officeAddress}
            onChange={(e) => {
              setForm({ ...form, officeAddress: e.target.value });
              clearError('officeAddress');
            }}
            placeholder="Level 14, West Tower, World Trade Center, Colombo 01, Sri Lanka"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.officeAddress
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.officeAddress && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.officeAddress}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>Operating Hours Description</span>
          </label>
          <input
            type="text"
            value={form.businessHours}
            onChange={(e) => {
              setForm({ ...form, businessHours: e.target.value });
              clearError('businessHours');
            }}
            placeholder="24/7 Operations & Concierge Desk"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.businessHours
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.businessHours && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.businessHours}</p>
          )}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <Globe className="w-3.5 h-3.5 text-indigo-500" />
            <span>TripAdvisor / Review URL</span>
          </label>
          <input
            type="url"
            value={form.tripAdvisorUrl}
            onChange={(e) => {
              setForm({ ...form, tripAdvisorUrl: e.target.value });
              clearError('tripAdvisorUrl');
            }}
            placeholder="https://tripadvisor.com/wayfarer_ceylon"
            className={`w-full h-11 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
              errors.tripAdvisorUrl
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#8069BF] bg-slate-50/50 focus:bg-white'
            }`}
          />
          {errors.tripAdvisorUrl && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.tripAdvisorUrl}</p>
          )}
        </div>
      </div>
    </form>
  );
};
