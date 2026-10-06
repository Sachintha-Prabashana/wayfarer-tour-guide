import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Upload, Sparkles, X, MapPin, Loader2, ArrowRight, RefreshCw, Link2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { FormMessage } from '@/components/ui/FormMessage';
import {
  createDestinationSchema,
  type CreateDestinationSchemaInput,
} from '@/validations/destination.schema';
import {
  useCreateDestinationMutation,
  useUpdateDestinationMutation,
} from '@/hooks/queries/useDestinationsQuery';
import { destinationService } from '@/services/destinationService';
import { SRI_LANKA_REGIONS, type Destination } from '@/types/destination';
import { generateSlug } from '@/utils/slug.util';

interface DestinationFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination | null;
}

export const DestinationFormDrawer: React.FC<DestinationFormDrawerProps> = ({
  isOpen,
  onClose,
  destination,
}) => {
  const isEditing = !!destination;
  const [isUploading, setIsUploading] = useState(false);
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateDestinationSchemaInput>({
    resolver: zodResolver(createDestinationSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      imageUrl: '',
      region: SRI_LANKA_REGIONS[0],
      isFeatured: false,
    },
  });

  const watchedName = watch('name');
  const watchedSlug = watch('slug');
  const watchedImageUrl = watch('imageUrl');

  const createMutation = useCreateDestinationMutation(() => {
    onClose();
    reset();
  });

  const updateMutation = useUpdateDestinationMutation(() => {
    onClose();
    reset();
  });

  useEffect(() => {
    setIsSlugManuallyEdited(false);
    if (destination) {
      reset({
        name: destination.name,
        slug: destination.slug,
        description: destination.description || '',
        imageUrl: destination.imageUrl || '',
        region: destination.region || SRI_LANKA_REGIONS[0],
        isFeatured: destination.isFeatured,
      });
    } else {
      reset({
        name: '',
        slug: '',
        description: '',
        imageUrl: '',
        region: SRI_LANKA_REGIONS[0],
        isFeatured: false,
      });
    }
  }, [destination, reset, isOpen]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setValue('name', newName, { shouldValidate: true });
    if (!isSlugManuallyEdited) {
      setValue('slug', generateSlug(newName), { shouldValidate: true });
    }
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugManuallyEdited(true);
    setValue('slug', e.target.value, { shouldValidate: true });
  };

  const handleResyncSlug = () => {
    setIsSlugManuallyEdited(false);
    const newSlug = generateSlug(watchedName || '');
    setValue('slug', newSlug, { shouldValidate: true });
    toast.info('Slug synchronized with name');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size exceeds 5MB limit');
      return;
    }

    setIsUploading(true);
    try {
      const res = await destinationService.uploadImage(file);
      const url = res.url || res.imageUrl || '';
      setValue('imageUrl', url, { shouldValidate: true, shouldDirty: true });
      toast.success('Hero photo uploaded to Cloudinary');
    } catch {
      toast.error('Photo upload failed. Check connection.');
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit = (formData: CreateDestinationSchemaInput) => {
    if (isEditing && destination) {
      updateMutation.mutate({
        id: destination.id,
        data: formData,
      });
    } else {
      createMutation.mutate(formData);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending || isUploading;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col bg-white text-[#1F1B26] shadow-2xl border-l border-[#7C7296]/20"
      >
        {/* Drawer Header */}
        <div className="p-6 bg-gradient-to-r from-[#1F1B26] via-[#2D2638] to-[#1F1B26] text-white shrink-0 border-b border-white/10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8069BF]/30 text-[#C9A74D] text-[10px] font-bold uppercase tracking-wider mb-2">
            <MapPin className="w-3 h-3" />
            <span>{isEditing ? 'Update Hotspot' : 'Add Hotspot'}</span>
          </div>
          <SheetTitle className="text-xl font-bold font-outfit text-white">
            {isEditing ? `Edit "${destination?.name}"` : 'New Sri Lanka Destination'}
          </SheetTitle>
          <SheetDescription className="text-xs text-slate-300 font-light mt-1">
            Configure metadata, assign regional territory, and upload high-resolution hero imagery.
          </SheetDescription>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex-1 overflow-y-auto p-6 space-y-4.5"
        >
          {/* Destination Name */}
          <div className="space-y-1.5">
            <Label htmlFor="dest-name" required>
              Destination Name
            </Label>
            <Input
              id="dest-name"
              {...register('name')}
              onChange={handleNameChange}
              error={Boolean(errors.name)}
              placeholder="e.g. Sigiriya Rock Fortress"
              className="text-xs rounded-xl"
            />
            <FormMessage error={errors.name?.message} />
          </div>

          {/* Slug & Region */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="dest-slug">
                  URL Slug (Optional)
                </Label>
                {isSlugManuallyEdited && (
                  <button
                    type="button"
                    onClick={handleResyncSlug}
                    className="text-[10px] text-[#8069BF] hover:text-[#6752A5] font-semibold flex items-center gap-1 transition cursor-pointer"
                    title="Sync slug with current destination name"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    <span>Re-sync</span>
                  </button>
                )}
              </div>
              <Input
                id="dest-slug"
                {...register('slug')}
                onChange={handleSlugChange}
                error={Boolean(errors.slug)}
                placeholder="sigiriya-rock-fortress"
                className="text-xs font-mono rounded-xl"
              />
              <FormMessage error={errors.slug?.message} />
              {watchedSlug && !errors.slug && (
                <p className="text-[10px] text-slate-400 mt-1 font-mono truncate flex items-center gap-1">
                  <Link2 className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                  <span>/destinations/{watchedSlug}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dest-region" required>
                Region
              </Label>
              <select
                id="dest-region"
                {...register('region')}
                className="w-full bg-[#F4F3F7] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#8069BF]/30"
              >
                {SRI_LANKA_REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Hero Photo Upload */}
          <div className="space-y-1.5">
            <Label>Hero Photography (Cloudinary)</Label>
            <div className="flex gap-3 items-start">
              {watchedImageUrl ? (
                <div className="relative w-28 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 group">
                  <img src={watchedImageUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setValue('imageUrl', '');
                    }}
                    className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : null}

              <label className="flex-1 border-2 border-dashed border-slate-200 hover:border-[#8069BF] rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer bg-[#F4F3F7]/50 hover:bg-[#8069BF]/5 transition">
                {isUploading ? (
                  <div className="flex items-center gap-2 text-xs text-[#8069BF] font-bold">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading photo...</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-slate-700">Upload Hero Image</span>
                    <span className="text-[10px] text-slate-400">JPG, PNG, WEBP up to 5MB</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="dest-desc">Description</Label>
            <textarea
              id="dest-desc"
              {...register('description')}
              rows={4}
              placeholder="Highlight historical significance, landscapes, activities..."
              className={`w-full rounded-xl p-3.5 text-xs font-medium text-[#1F1B26] outline-none transition resize-none ${
                errors.description
                  ? 'border border-rose-500 bg-rose-50/50 focus:ring-2 focus:ring-rose-500/20'
                  : 'bg-[#F4F3F7] focus:ring-2 focus:ring-[#8069BF]/30'
              }`}
            />
            <FormMessage error={errors.description?.message} />
          </div>

          {/* Spotlight Toggle */}
          <div className="p-3.5 bg-[#F4F3F7] rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C9A74D]" />
              <div>
                <div className="text-xs font-bold text-[#1F1B26]">Feature in Public Showcase</div>
                <div className="text-[10px] text-slate-400">Promote on homepage destinations grid</div>
              </div>
            </div>
            <input
              type="checkbox"
              {...register('isFeatured')}
              className="w-4 h-4 accent-[#8069BF] cursor-pointer"
            />
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isPending}
              className="rounded-xl text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isPending}
              className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shadow-md shadow-[#8069BF]/30 flex items-center gap-1.5 px-4"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <span>{isEditing ? 'Save Changes' : 'Create Hotspot'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};
