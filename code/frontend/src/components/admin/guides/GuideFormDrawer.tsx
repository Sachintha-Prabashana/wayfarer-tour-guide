import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { FormMessage } from '@/components/ui/FormMessage';
import { useCreateGuideMutation, useUpdateGuideMutation } from '@/hooks/queries/useGuidesQuery';
import type { Guide, GuideType } from '@/types/guide';
import {
  createGuideSchema,
  type CreateGuideSchemaInput,
} from '@/validations/guide.schema';
import { cn } from '@/utils/cn';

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

  const createMutation = useCreateGuideMutation(() => onClose());
  const updateMutation = useUpdateGuideMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateGuideSchemaInput>({
    resolver: zodResolver(createGuideSchema),
    defaultValues: {
      name: initialData?.name || '',
      phone: initialData?.phone || '',
      email: initialData?.email || '',
      sltdaLicenseNo: initialData?.sltdaLicenseNo || '',
      guideType: (initialData?.guideType as GuideType) || 'NATIONAL_GUIDE',
      languages: initialData?.languages || ['English'],
      experienceYears: initialData?.experienceYears || (initialData ? 1 : 3),
      rating: initialData?.rating ? Number(initialData.rating) : 5.0,
      avatar: initialData?.avatar || '',
      dailyRateUSD: initialData?.dailyRateUSD ? Number(initialData.dailyRateUSD) : undefined,
      bio: initialData?.bio || '',
    },
  });

  const languages = watch('languages') || [];

  const toggleLanguage = (lang: string) => {
    if (languages.includes(lang)) {
      if (languages.length > 1) {
        setValue(
          'languages',
          languages.filter((l) => l !== lang),
          { shouldValidate: true }
        );
      }
    } else {
      setValue('languages', [...languages, lang], { shouldValidate: true });
    }
  };

  const onFormSubmit = (data: CreateGuideSchemaInput) => {
    const payload = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim() || undefined,
      sltdaLicenseNo: data.sltdaLicenseNo?.trim() || undefined,
      guideType: data.guideType,
      languages: data.languages,
      experienceYears: data.experienceYears,
      rating: data.rating,
      avatar: data.avatar?.trim() || undefined,
      dailyRateUSD: data.dailyRateUSD,
      bio: data.bio?.trim() || undefined,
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

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <Label required>Full Name</Label>
          <Input
            {...register('name')}
            error={Boolean(errors.name)}
            placeholder="e.g. Asela Bandara"
            className="text-xs rounded-xl"
          />
          <FormMessage error={errors.name?.message} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label required>Phone (WhatsApp)</Label>
            <Input
              {...register('phone')}
              error={Boolean(errors.phone)}
              placeholder="+94 77 123 4567"
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.phone?.message} />
          </div>

          <div className="space-y-1.5">
            <Label>Email Address</Label>
            <Input
              type="email"
              {...register('email')}
              error={Boolean(errors.email)}
              placeholder="guide@wayfarer.lk"
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.email?.message} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>SLTDA License Number</Label>
            <Input
              {...register('sltdaLicenseNo')}
              error={Boolean(errors.sltdaLicenseNo)}
              placeholder="SLTDA/NTG-8492"
              className="text-xs rounded-xl font-mono"
            />
            <FormMessage error={errors.sltdaLicenseNo?.message} />
          </div>

          <div className="space-y-1.5">
            <Label required>Guide Classification</Label>
            <select
              {...register('guideType')}
              className={cn(
                'w-full text-xs bg-slate-50 border rounded-xl px-3 py-2.5 font-semibold text-slate-700 outline-none transition-all',
                errors.guideType
                  ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20 bg-rose-50/50'
                  : 'border-slate-200 focus:border-[#8069BF]'
              )}
            >
              <option value="NATIONAL_GUIDE">National Tourist Guide Lecturer</option>
              <option value="CHAUFFEUR_GUIDE">Chauffeur Tourist Guide</option>
              <option value="SITE_GUIDE">Site Specialist Guide</option>
              <option value="SPECIALIST_GUIDE">Wildlife / Trekking Guide</option>
            </select>
            <FormMessage error={errors.guideType?.message} />
          </div>
        </div>

        {/* Languages Multi-Select */}
        <div className="space-y-1.5">
          <Label required>Spoken Languages</Label>
          <div
            className={cn(
              'flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-50 border transition-all',
              errors.languages ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200'
            )}
          >
            {AVAILABLE_LANGUAGES.map((lang) => {
              const isSelected = languages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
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
          <FormMessage error={errors.languages?.message} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label required>Experience (Years)</Label>
            <Input
              type="number"
              min="0"
              {...register('experienceYears', { valueAsNumber: true })}
              error={Boolean(errors.experienceYears)}
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.experienceYears?.message} />
          </div>

          <div className="space-y-1.5">
            <Label required>Star Rating (1-5)</Label>
            <Input
              type="number"
              step="0.1"
              min="1"
              max="5"
              {...register('rating', { valueAsNumber: true })}
              error={Boolean(errors.rating)}
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.rating?.message} />
          </div>

          <div className="space-y-1.5">
            <Label>Daily Rate (USD)</Label>
            <Input
              type="number"
              min="0"
              placeholder="50"
              {...register('dailyRateUSD', {
                setValueAs: (v) => (v === '' || v === null || isNaN(Number(v)) ? undefined : Number(v)),
              })}
              error={Boolean(errors.dailyRateUSD)}
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.dailyRateUSD?.message} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Avatar Photo URL</Label>
          <Input
            {...register('avatar')}
            error={Boolean(errors.avatar)}
            placeholder="https://images.unsplash.com/..."
            className="text-xs rounded-xl"
          />
          <FormMessage error={errors.avatar?.message} />
        </div>

        <div className="space-y-1.5">
          <Label>Biography & Background</Label>
          <textarea
            rows={3}
            {...register('bio')}
            placeholder="Brief summary of guiding experience, cultural knowledge, etc."
            className={cn(
              'w-full text-xs p-3 rounded-xl border bg-white outline-none transition-all',
              errors.bio
                ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/20 bg-rose-50/50'
                : 'border-slate-200 focus:border-[#8069BF]'
            )}
          />
          <FormMessage error={errors.bio?.message} />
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
