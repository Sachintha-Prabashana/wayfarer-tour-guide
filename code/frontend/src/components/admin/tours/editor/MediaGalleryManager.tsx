import React, { useState } from 'react';
import type { TourPackageFormData } from '@/types/tour';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Input } from '@/components/ui/Input';
import {
  Plus,
  Trash2,
  Star,
  CheckCircle2,
  Sparkles,
  Layers,
  Upload,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

// Preset landmark assets
import teaImg from '@/assets/images/ceylon_tea_highlands.jpg';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';
import sigiriyaSquareImg from '@/assets/images/sigiriya.jpg';
import yalaImg from '@/assets/images/yala_leopards_safari.jpg';
import yalaAltImg from '@/assets/images/yala.jpg';
import nineArchImg from '@/assets/images/nine_arch.jpg';
import nineArchBridgeImg from '@/assets/images/ella_nine_arch_bridge.jpg';
import kandyImg from '@/assets/images/kandy_temple_lake.jpg';
import galleImg from '@/assets/images/galle_fort_ramparts.jpg';
import mirissaImg from '@/assets/images/mirissa.jpg';
import vanImg from '@/assets/images/van.jpg';

import { FormMessage } from '@/components/ui/FormMessage';

interface MediaGalleryManagerProps {
  formData: TourPackageFormData;
  onChange: (updated: Partial<TourPackageFormData>) => void;
  onCoverFileChange?: (file: File | null) => void;
  onGalleryFilesChange?: (files: File[]) => void;
  errors?: Record<string, string>;
}

const MAX_GALLERY_IMAGES = 5;

const PRESET_LIBRARY = [
  { label: 'Sigiriya Lion Rock Fortress', src: sigiriyaImg, tag: 'Cultural' },
  { label: 'Ceylon Tea Highlands Mist', src: teaImg, tag: 'Highlands' },
  { label: 'Ella Nine Arch Bridge', src: nineArchBridgeImg, tag: 'Railway / Scenic' },
  { label: 'Kandy Temple & Lake', src: kandyImg, tag: 'Heritage' },
  { label: 'Yala Leopard Safari', src: yalaImg, tag: 'Wildlife' },
  { label: 'Mirissa Palm Beach & Coast', src: mirissaImg, tag: 'Beach' },
  { label: 'Galle Dutch Ramparts', src: galleImg, tag: 'Colonial' },
  { label: 'Yala Wilderness Plains', src: yalaAltImg, tag: 'Nature' },
  { label: 'Nine Arch Hillside Valley', src: nineArchImg, tag: 'Scenic' },
  { label: 'Sigiriya Rock Panorama', src: sigiriyaSquareImg, tag: 'Ancient Citadel' },
  { label: 'Private Executive Tourist Van', src: vanImg, tag: 'Fleet Transport' },
];

export const MediaGalleryManager: React.FC<MediaGalleryManagerProps> = ({
  formData,
  onChange,
  onCoverFileChange,
  onGalleryFilesChange,
  errors,
}) => {
  const [customUrlInput, setCustomUrlInput] = useState('');

  const galleryUrls = formData.galleryImages || [];
  const galleryFiles = formData.galleryImageFiles || [];
  const currentTotal = galleryUrls.length + galleryFiles.length;

  const handleAddCustomUrl = () => {
    if (!customUrlInput.trim()) return;
    if (currentTotal >= MAX_GALLERY_IMAGES) {
      toast.error(`Maximum limit of ${MAX_GALLERY_IMAGES} gallery photos reached.`);
      return;
    }
    const url = customUrlInput.trim();
    const updated = [...galleryUrls, url];
    onChange({
      galleryImages: updated,
      images: updated,
      image: formData.image || url,
      imageUrl: formData.imageUrl || url,
    });
    setCustomUrlInput('');
    toast.success('Photo added to gallery');
  };

  const handleSelectPresetForGallery = (src: string) => {
    if (galleryUrls.includes(src)) return;
    if (currentTotal >= MAX_GALLERY_IMAGES) {
      toast.error(`Maximum limit of ${MAX_GALLERY_IMAGES} gallery photos reached.`);
      return;
    }
    const updated = [...galleryUrls, src];
    onChange({
      galleryImages: updated,
      images: updated,
      image: formData.image || src,
      imageUrl: formData.imageUrl || src,
    });
    toast.success('Added landmark preset');
  };

  const handleSetAsPrimary = (src: string) => {
    onChange({ image: src, imageUrl: src });
    toast.success('Updated primary cover photo');
  };

  const handleRemovePhoto = (index: number) => {
    const removedSrc = galleryUrls[index];
    const updated = galleryUrls.filter((_, i) => i !== index);
    const newPrimary =
      formData.image === removedSrc
        ? updated[0] || (galleryFiles[0] ? URL.createObjectURL(galleryFiles[0]) : '')
        : formData.image;

    onChange({
      galleryImages: updated,
      images: updated,
      image: newPrimary,
      imageUrl: newPrimary,
    });
    toast.info('Removed photo from gallery');
  };

  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files);
    const availableSlots = MAX_GALLERY_IMAGES - currentTotal;

    if (availableSlots <= 0) {
      toast.error(`Maximum limit of ${MAX_GALLERY_IMAGES} gallery photos reached.`);
      return;
    }

    const filesToAdd = incoming.slice(0, availableSlots);
    if (incoming.length > availableSlots) {
      toast.warning(`Only ${availableSlots} more image(s) added (Maximum ${MAX_GALLERY_IMAGES} allowed).`);
    }

    const updated = [...galleryFiles, ...filesToAdd];
    onGalleryFilesChange?.(updated);
    onChange({
      galleryImageFiles: updated,
      image: formData.image || (filesToAdd[0] ? URL.createObjectURL(filesToAdd[0]) : ''),
    });
    toast.success(`${filesToAdd.length} image(s) uploaded`);
  };

  const handleRemoveNewFile = (index: number) => {
    const updated = galleryFiles.filter((_, i) => i !== index);
    onGalleryFilesChange?.(updated);
    onChange({ galleryImageFiles: updated });
    toast.info('Removed uploaded photo');
  };

  const handleClearCoverPhoto = () => {
    onCoverFileChange?.(null);
    onChange({
      image: '',
      imageUrl: '',
      coverImageFile: null,
    });
    toast.info('Cleared cover photo');
  };

  const handlePresetClick = (src: string) => {
    const idx = galleryUrls.indexOf(src);
    if (idx >= 0) {
      handleRemovePhoto(idx);
    } else {
      handleSelectPresetForGallery(src);
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Primary Banner Showcase */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center font-bold">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base font-outfit">
                Primary Hero Banner
              </h3>
              <p className="text-xs text-slate-500">
                This image is featured as the large header photo across tour cards and hero banners.
              </p>
            </div>
          </div>
        </div>

        {(errors?.image || errors?.imageUrl || errors?.images) && (
          <FormMessage
            error={errors.image || errors.imageUrl || errors.images}
            className="text-xs font-semibold p-3 bg-rose-50/50 rounded-xl border border-rose-200"
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7">
            {formData.image ? (
              <div className="relative aspect-16/9 rounded-3xl overflow-hidden border-2 border-slate-200 shadow-md bg-slate-900 group">
                <img
                  src={formData.image}
                  alt={formData.title || 'Tour Preview'}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-[#8069BF] w-fit mb-2 shadow-xs">
                    Primary Display Cover
                  </span>
                  <h4 className="text-lg font-bold font-outfit truncate">
                    {formData.title || 'Untitled Tour Package'}
                  </h4>
                  <p className="text-xs text-slate-200 line-clamp-1">
                    {formData.subtitle || 'Private Guided Chauffeur Experience'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative aspect-16/9 rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/70 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-2">
                  <Star className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-slate-700">No Cover Photo Selected</span>
                <span className="text-[11px] text-slate-400 mt-1 max-w-xs">
                  Upload a custom cover photo or select from the gallery below.
                </span>
              </div>
            )}
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-3">
              <h5 className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#8069BF]" />
                Upload Custom Cover Photo
              </h5>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Upload a high-resolution landscape photo (16:9 ratio, min 1920x1080px).
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <label className="flex-1 py-2.5 px-4 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50/50 text-[#8069BF] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition shadow-xs">
                  <Upload className="w-4 h-4" />
                  <span>{formData.image ? 'Replace Cover' : 'Upload Cover'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        onCoverFileChange?.(file);
                        onChange({
                          image: URL.createObjectURL(file),
                          coverImageFile: file,
                        });
                        toast.success('Cover photo uploaded');
                      }
                    }}
                    className="hidden"
                  />
                </label>

                {formData.image && (
                  <AdminButton
                    variant="outline"
                    size="sm"
                    icon={<Trash2 className="w-3.5 h-3.5" />}
                    onClick={handleClearCoverPhoto}
                    title="Remove current cover photo"
                  >
                    Clear
                  </AdminButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Gallery Photos Manager with max 5 enforcement */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base font-outfit">
                Tour Photo Gallery
              </h3>
              <p className="text-xs text-slate-500">
                Manage destination shots, boutique hotel stays, and scenic highway views.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${
                currentTotal >= MAX_GALLERY_IMAGES
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {currentTotal} / {MAX_GALLERY_IMAGES} Photos
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {galleryUrls.map((src, idx) => {
            const isPrimary = formData.image === src;
            return (
              <div
                key={`url-${idx}`}
                className={`group relative aspect-4/3 rounded-2xl overflow-hidden border-2 transition ${
                  isPrimary
                    ? 'border-[#8069BF] shadow-md ring-2 ring-[#8069BF]/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <img src={src} alt="Gallery" className="w-full h-full object-cover" />

                {isPrimary && (
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#8069BF] text-white font-bold text-[9px] flex items-center gap-1 shadow-xs z-10">
                    <CheckCircle2 className="w-3 h-3" />
                    Cover
                  </div>
                )}

                {/* Direct Visible Remove Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemovePhoto(idx);
                  }}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-rose-600/90 hover:bg-rose-700 text-white flex items-center justify-center shadow-md transition z-20"
                  title="Remove from gallery"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2 p-2">
                  {!isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetAsPrimary(src)}
                      className="px-2 py-1 rounded-lg bg-white/95 text-slate-800 hover:bg-[#8069BF] hover:text-white font-bold text-[10px] flex items-center gap-1 transition shadow-sm"
                      title="Set as primary cover"
                    >
                      <Star className="w-3 h-3" />
                      Set Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(idx)}
                    className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition shadow-sm"
                    title="Remove from gallery"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* New Uploads Preview */}
          {galleryFiles.map((file, idx) => (
            <div
              key={`file-${idx}`}
              className="group relative aspect-4/3 rounded-2xl overflow-hidden border-2 border-emerald-400 shadow-sm"
            >
              <img src={URL.createObjectURL(file)} alt="New Upload" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold text-[9px] z-10">
                New File
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveNewFile(idx);
                }}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-md transition z-20"
                title="Remove uploaded file"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Upload Button or Add via URL */}
        {currentTotal < MAX_GALLERY_IMAGES && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <label className="border-2 border-dashed border-slate-200 hover:border-[#8069BF]/50 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer bg-slate-50/50 hover:bg-white transition text-center">
              <Upload className="w-6 h-6 text-slate-400 mb-1" />
              <span className="text-xs font-bold text-slate-700">Upload Gallery Photos</span>
              <span className="text-[10px] text-slate-400 mt-0.5">
                PNG, JPG, WebP ({MAX_GALLERY_IMAGES - currentTotal} slot(s) remaining)
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleGalleryFileUpload}
                className="hidden"
              />
            </label>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-700">Add via Web Image URL</span>
              <div className="flex gap-2">
                <Input
                  value={customUrlInput}
                  onChange={(e) => setCustomUrlInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="rounded-xl text-xs h-9 bg-white"
                />
                <AdminButton
                  variant="primary"
                  size="sm"
                  icon={<Plus className="w-3.5 h-3.5" />}
                  onClick={handleAddCustomUrl}
                  disabled={!customUrlInput.trim()}
                >
                  Add
                </AdminButton>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Preset Landmark Library */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base font-outfit">
              Curated Sri Lanka Landmark Library
            </h3>
            <p className="text-xs text-slate-500">
              One-click add verified high-resolution landmark photography. Click again to remove.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {PRESET_LIBRARY.map((preset, idx) => {
            const isAdded = galleryUrls.includes(preset.src);
            return (
              <div
                key={`preset-${idx}`}
                className={`relative rounded-2xl overflow-hidden border transition group cursor-pointer ${
                  isAdded
                    ? 'border-[#8069BF] ring-2 ring-[#8069BF]/20 bg-purple-50/30'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
                onClick={() => handlePresetClick(preset.src)}
              >
                <div className="aspect-4/3 w-full overflow-hidden">
                  <img
                    src={preset.src}
                    alt={preset.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-2 bg-white">
                  <div className="text-[10px] font-bold text-slate-800 truncate">{preset.label}</div>
                  <div className="text-[9px] text-[#8069BF] font-semibold">{preset.tag}</div>
                </div>

                {isAdded ? (
                  <div className="absolute top-1.5 right-1.5 p-1 bg-emerald-600 text-white rounded-full shadow-xs group-hover:bg-rose-600 transition" title="Click to remove">
                    <CheckCircle2 className="w-3 h-3 group-hover:hidden" />
                    <X className="w-3 h-3 hidden group-hover:block" />
                  </div>
                ) : (
                  <div className="absolute top-1.5 right-1.5 p-1 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition">
                    <Plus className="w-3 h-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
