import React, { useState } from 'react';
import { Compass, Loader2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { useCreateGuideMutation, useUpdateGuideMutation } from '@/hooks/queries/useGuidesQuery';
import type { Guide } from '@/types/guide';

interface GuideFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Guide | null;
}

interface GuideFormContentProps {
  initialData?: Guide | null;
  onClose: () => void;
}

const AVAILABLE_LANGUAGES = [
  'English',
  'German',
  'French',
  'Russian',
  'Mandarin',
  'Italian',
  'Japanese',
  'Spanish',
  'Arabic',
  'Sinhala',
  'Tamil',
];

const GuideFormContent: React.FC<GuideFormContentProps> = ({ initialData, onClose }) => {
  const isEditing = !!initialData;

  const [name, setName] = useState(initialData?.name || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [sltdaLicenseNo, setSltdaLicenseNo] = useState(initialData?.sltdaLicenseNo || '');
  const [guideType, setGuideType] = useState(initialData?.guideType || 'NATIONAL_GUIDE');
  const [languages, setLanguages] = useState<string[]>(initialData?.languages || ['English']);
  const [experienceYears, setExperienceYears] = useState(initialData?.experienceYears || (initialData ? 1 : 3));
  const [rating, setRating] = useState(initialData?.rating ? Number(initialData.rating) : 5.0);
  const [avatar, setAvatar] = useState(initialData?.avatar || '');
  const [dailyRateUSD, setDailyRateUSD] = useState(initialData?.dailyRateUSD ? String(initialData.dailyRateUSD) : '');
  const [bio, setBio] = useState(initialData?.bio || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateGuideMutation(() => onClose());
  const updateMutation = useUpdateGuideMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const toggleLanguage = (lang: string) => {
    if (languages.includes(lang)) {
      if (languages.length > 1) {
        setLanguages(languages.filter((l) => l !== lang));
      }
    } else {
      setLanguages([...languages, lang]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      sltdaLicenseNo: sltdaLicenseNo.trim() || undefined,
      guideType,
      languages,
      experienceYears: Number(experienceYears) || 1,
      rating: Number(rating) || 5.0,
      avatar: avatar.trim() || undefined,
      dailyRateUSD: dailyRateUSD ? Number(dailyRateUSD) : undefined,
      bio: bio.trim() || undefined,
    };

    if (isEditing && initialData) {
      updateMutation.mutate({ id: initialData.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <>
      <SheetHeader className="space-y-1 text-left border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 text-[#8069BF]">
          <Compass className="w-5 h-5" />
          <SheetTitle className="text-lg font-black text-[#1F1B26] font-outfit">
            {isEditing ? 'Edit Tour Guide Profile' : 'Register New Tour Guide'}
          </SheetTitle>
        </div>
        <SheetDescription className="text-xs text-slate-500">
          {isEditing
            ? `Update professional credentials for ${initialData?.name}`
            : 'Add an SLTDA certified tourist guide or national lecturer'}
        </SheetDescription>
      </SheetHeader>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Full Name *</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Asela Bandara"
            className="text-xs rounded-xl"
          />
          {errors.name && <p className="text-[11px] text-rose-500 font-semibold">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Phone (WhatsApp) *</Label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+94 77 123 4567"
              className="text-xs rounded-xl"
            />
            {errors.phone && <p className="text-[11px] text-rose-500 font-semibold">{errors.phone}</p>}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Email Address</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="guide@wayfarer.lk"
              className="text-xs rounded-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">SLTDA License Number</Label>
            <Input
              value={sltdaLicenseNo}
              onChange={(e) => setSltdaLicenseNo(e.target.value)}
              placeholder="SLTDA/NTG-8492"
              className="text-xs rounded-xl font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Guide Classification</Label>
            <select
              value={guideType}
              onChange={(e) => setGuideType(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 outline-none"
            >
              <option value="NATIONAL_GUIDE">National Tourist Guide Lecturer</option>
              <option value="CHAUFFEUR_GUIDE">Chauffeur Tourist Guide</option>
              <option value="SITE_GUIDE">Site Specialist Guide</option>
              <option value="SPECIALIST_GUIDE">Wildlife / Trekking Guide</option>
            </select>
          </div>
        </div>

        {/* Languages Multi-Select */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Spoken Languages</Label>
          <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200">
            {AVAILABLE_LANGUAGES.map((lang) => {
              const isSelected = languages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    isSelected
                      ? 'bg-[#8069BF] text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {lang} {isSelected && '✓'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Experience (Years)</Label>
            <Input
              type="number"
              min="0"
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Star Rating (1-5)</Label>
            <Input
              type="number"
              step="0.1"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="text-xs rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700">Daily Rate (USD)</Label>
            <Input
              type="number"
              min="0"
              value={dailyRateUSD}
              onChange={(e) => setDailyRateUSD(e.target.value)}
              placeholder="50"
              className="text-xs rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Avatar Photo URL</Label>
          <Input
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="text-xs rounded-xl"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Biography & Background</Label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Brief summary of guiding experience, cultural knowledge, etc."
            className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#8069BF]"
          />
        </div>

        <SheetFooter className="border-t pt-4 flex gap-2">
          <Button variant="ghost" size="sm" type="button" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            size="sm"
            type="submit"
            disabled={isPending}
            className="bg-[#8069BF] hover:bg-[#6752A5] text-white font-bold"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>{isEditing ? 'Update Guide' : 'Register Guide'}</span>
            )}
          </Button>
        </SheetFooter>
      </form>
    </>
  );
};

export const GuideFormDrawer: React.FC<GuideFormDrawerProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto p-6 space-y-6">
        {isOpen && (
          <GuideFormContent
            key={initialData ? `edit-${initialData.id}` : 'create'}
            initialData={initialData}
            onClose={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
