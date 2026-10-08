import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  MessageSquare,
  Mail,
  Phone,
  User,
  HelpCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  inquiryService,
  type InquiryCategory,
  type PreferredContactMethod,
  type InquirySubmission,
} from '@/services/inquiryService';
import { toast } from 'sonner';

interface InquiryFormProps {
  defaultTourId?: string;
  defaultTourTitle?: string;
  onSuccessCallback?: (inquiry: InquirySubmission) => void;
  isModalContent?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultTourId,
  defaultTourTitle,
  onSuccessCallback,
  isModalContent = false,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: (defaultTourId ? 'custom_tour_help' : 'general') as InquiryCategory,
    preferredContact: 'email' as PreferredContactMethod,
    subject: defaultTourTitle ? `Inquiry regarding: ${defaultTourTitle}` : '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<InquirySubmission | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide details for your inquiry';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Inquiry message must be at least 10 characters long';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const inquiry = await inquiryService.submitInquiry({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        category: formData.category,
        preferredContact: formData.preferredContact,
        subject: formData.subject.trim() || undefined,
        message: formData.message.trim(),
        tourId: defaultTourId,
        tourTitle: defaultTourTitle,
      });

      setSubmittedInquiry(inquiry);
      toast.success('Inquiry Submitted Successfully!', {
        description: `Reference Code: ${inquiry.referenceId}. A specialist will reach out shortly.`,
      });

      if (onSuccessCallback) {
        onSuccessCallback(inquiry);
      }
    } catch {
      toast.error('Failed to submit inquiry', {
        description: 'Please try again or contact us directly via WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      category: 'general',
      preferredContact: 'email',
      subject: '',
      message: '',
    });
    setErrors({});
    setSubmittedInquiry(null);
  };

  // Submitted Success View
  if (submittedInquiry) {
    return (
      <div
        className={`rounded-3xl bg-white border border-emerald-200 p-6 sm:p-8 text-center space-y-6 ${isModalContent ? '' : 'shadow-xl'}`}
      >
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#ca9e48]/15 text-[#1b3829] font-bold text-xs uppercase tracking-wider">
            Inquiry Registered
          </span>
          <h3 className="text-2xl font-extrabold text-[#1b3829]">
            Thank You, {submittedInquiry.name}!
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Your inquiry has been received by our dedicated tour operations team.
          </p>
        </div>

        {/* Reference Ticket Box */}
        <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e5dfeb] max-w-md mx-auto text-left space-y-2 text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500 font-medium">Inquiry Reference Code:</span>
            <span className="font-mono font-bold text-[#8069bf] text-sm bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
              {submittedInquiry.referenceId}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Preferred Contact:</span>
            <span className="font-semibold capitalize text-slate-800">
              {submittedInquiry.preferredContact}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Category:</span>
            <span className="font-semibold capitalize text-slate-800">
              {submittedInquiry.category.replace('_', ' ')}
            </span>
          </div>
          {submittedInquiry.tourTitle && (
            <div className="flex items-center justify-between text-slate-600">
              <span>Tour:</span>
              <span className="font-semibold text-slate-800 truncate max-w-[200px]">
                {submittedInquiry.tourTitle}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          ⏱️ SLA Guarantee: A senior travel specialist will contact you within{' '}
          <strong>2 to 4 hours</strong> via your preferred method.
        </p>

        <div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Submit Another Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl bg-white border border-[#e5dfeb] p-6 sm:p-8 space-y-5 ${isModalContent ? '' : 'shadow-xl shadow-slate-900/5'}`}
    >
      {/* Form Header */}
      <div className="space-y-1">
        <h3 className="text-xl sm:text-2xl font-bold text-[#1b3829] tracking-tight">
          Send an Inquiry
        </h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Have a question about tours, private drivers, visas, or custom itineraries? Send us a
          message below.
        </p>
      </div>

      {/* Contextual Tour Badge if pre-filled */}
      {defaultTourTitle && (
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-2 text-xs text-purple-900">
          <HelpCircle className="w-4 h-4 text-[#8069bf] shrink-0" />
          <span>
            Inquiring about: <strong className="font-bold">{defaultTourTitle}</strong>
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#ca9e48]" />
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white transition ${
              errors.name
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#ca9e48]'
            }`}
          />
          {errors.name && <p className="text-[11px] text-rose-500 font-medium">{errors.name}</p>}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#ca9e48]" />
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white transition ${
              errors.email
                ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                : 'border-slate-200 focus:border-[#ca9e48]'
            }`}
          />
          {errors.email && <p className="text-[11px] text-rose-500 font-medium">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone / WhatsApp */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#ca9e48]" />
            Phone / WhatsApp{' '}
            <span className="text-slate-400 font-normal text-[10px]">(Optional)</span>
          </label>
          <input
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#ca9e48] focus:bg-white transition"
          />
        </div>

        {/* Category Dropdown */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#ca9e48]" />
            Inquiry Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, category: e.target.value as InquiryCategory }))
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:border-[#ca9e48] cursor-pointer"
          >
            <option value="general">General Question</option>
            <option value="custom_tour_help">Custom Tour / Itinerary Help</option>
            <option value="chauffeur_fleet">Chauffeur & Fleet Inquiry</option>
            <option value="visa_airport_info">Visa, Entry & Airport Pickup</option>
            <option value="booking_support">Existing Booking Support</option>
            <option value="partnership">Business / Agent Partnership</option>
          </select>
        </div>
      </div>

      {/* Preferred Contact Method */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Preferred Contact Method
        </label>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="preferredContact"
              value="email"
              checked={formData.preferredContact === 'email'}
              onChange={() => setFormData((prev) => ({ ...prev, preferredContact: 'email' }))}
              className="accent-[#ca9e48]"
            />
            <span>Email</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="preferredContact"
              value="whatsapp"
              checked={formData.preferredContact === 'whatsapp'}
              onChange={() => setFormData((prev) => ({ ...prev, preferredContact: 'whatsapp' }))}
              className="accent-[#ca9e48]"
            />
            <span>WhatsApp</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="preferredContact"
              value="phone"
              checked={formData.preferredContact === 'phone'}
              onChange={() => setFormData((prev) => ({ ...prev, preferredContact: 'phone' }))}
              className="accent-[#ca9e48]"
            />
            <span>Phone Call</span>
          </label>
        </div>
      </div>

      {/* Message Text Area */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#ca9e48]" />
            Inquiry Message <span className="text-rose-500">*</span>
          </span>
          <span className="text-[10px] text-slate-400 font-normal">
            {formData.message.length} / 1000
          </span>
        </div>
        <textarea
          rows={4}
          maxLength={1000}
          placeholder="Please describe your question or requirements in detail..."
          value={formData.message}
          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
          className={`w-full p-3.5 rounded-xl bg-slate-50 border text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white transition ${
            errors.message
              ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
              : 'border-slate-200 focus:border-[#ca9e48]'
          }`}
        />
        {errors.message && (
          <p className="text-[11px] text-rose-500 font-medium">{errors.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 px-6 rounded-2xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1b3829] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
};
