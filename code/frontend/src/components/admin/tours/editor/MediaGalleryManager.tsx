import React, { useState } from 'react';
import type { TourPackage } from '@/types/tour';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Star,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

// Preset high quality landmark assets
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

interface MediaGalleryManagerProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
}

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

export const MediaGalleryManager: React.FC<MediaGalleryManagerProps> = ({ formData, onChange }) => {
  const [customUrlInput, setCustomUrlInput] = useState('');
  const gallery =
    formData.galleryImages && formData.galleryImages.length > 0
      ? formData.galleryImages
      : [formData.image].filter(Boolean);

  const handleAddCustomUrl = () => {
    if (!customUrlInput.trim()) return;
    const url = customUrlInput.trim();
    const updated = [...gallery, url];
    onChange({
      galleryImages: updated,
      image: formData.image || url,
    });
    setCustomUrlInput('');
  };

  const handleSelectPresetForGallery = (src: string) => {
    if (gallery.includes(src)) return;
    const updated = [...gallery, src];
    onChange({
      galleryImages: updated,
      image: formData.image || src,
    });
  };

  const handleSetCover = (src: string) => {
    onChange({ image: src });
  };

  const handleRemoveImage = (index: number) => {
    const updated = gallery.filter((_, i) => i !== index);
    const newCover = formData.image === gallery[index] ? updated[0] || '' : formData.image;
    onChange({
      galleryImages: updated,
      image: newCover,
    });
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;
    const copy = [...gallery];
    const item = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = item;
    onChange({ galleryImages: copy });
  };

  return (
    <div className="space-y-6">
      {/* Primary Hero Banner Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center font-bold">
            <Star className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Featured Hero Cover Image
            </h3>
            <p className="text-xs text-slate-500">
              The main visual displayed on tour catalog cards and header hero banner.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          {/* Visual Preview */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border-2 border-[#C9A74D] shadow-md group">
            {formData.image ? (
              <img
                src={formData.image}
                alt="Tour Cover"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs">
                <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                <span>No cover image selected</span>
              </div>
            )}
            <div className="absolute top-2 left-2 bg-[#C9A74D] text-[#1F1B26] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Current Cover</span>
            </div>
          </div>

          {/* Direct URL input */}
          <div className="md:col-span-2 space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              Cover Image URL or Asset Path
            </label>
            <div className="flex gap-2">
              <Input
                value={formData.image || ''}
                onChange={(e) => onChange({ image: e.target.value })}
                placeholder="Paste image URL (https://...) or choose from library below"
                className="text-xs sm:text-sm rounded-xl"
              />
            </div>
            <p className="text-[11px] text-slate-500">
              Tip: You can also click any image in the gallery below to designate it as the primary
              cover.
            </p>
          </div>
        </div>
      </div>

      {/* Gallery Image Manager */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
                Tour Photo Gallery Showcase ({gallery.length} Images)
              </h3>
              <p className="text-xs text-slate-500">
                High resolution photography shown in the guest package gallery collage.
              </p>
            </div>
          </div>

          {/* Add custom URL */}
          <div className="flex gap-2 w-full sm:w-auto">
            <Input
              value={customUrlInput}
              onChange={(e) => setCustomUrlInput(e.target.value)}
              placeholder="Paste web image URL..."
              className="text-xs rounded-xl w-full sm:w-64"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCustomUrl();
                }
              }}
            />
            <Button
              type="button"
              size="sm"
              onClick={handleAddCustomUrl}
              className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shrink-0"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add
            </Button>
          </div>
        </div>

        {/* Visual Gallery Grid */}
        {gallery.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {gallery.map((imgSrc, idx) => {
              const isCover = formData.image === imgSrc;
              return (
                <div
                  key={`${imgSrc}-${idx}`}
                  className={`group relative rounded-2xl overflow-hidden bg-slate-100 border-2 transition-all shadow-2xs ${
                    isCover
                      ? 'border-[#C9A74D] ring-2 ring-[#C9A74D]/30'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="aspect-4/3 w-full overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={`Gallery item ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Image Badge / Status */}
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <span className="bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md backdrop-blur-xs">
                      #{idx + 1}
                    </span>
                    {isCover && (
                      <span className="bg-[#C9A74D] text-[#1F1B26] text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md shadow-xs">
                        Cover
                      </span>
                    )}
                  </div>

                  {/* Floating Action Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 'up')}
                        disabled={idx === 0}
                        className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 text-white disabled:opacity-20 flex items-center justify-center transition"
                        title="Move Earlier"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 'down')}
                        disabled={idx === gallery.length - 1}
                        className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/40 text-white disabled:opacity-20 flex items-center justify-center transition"
                        title="Move Later"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      {!isCover && (
                        <button
                          type="button"
                          onClick={() => handleSetCover(imgSrc)}
                          className="w-full py-1 rounded-lg bg-[#C9A74D] text-[#1F1B26] text-[10px] font-black uppercase hover:bg-[#b5943d] transition shadow-xs flex items-center justify-center gap-1"
                        >
                          <Star className="w-3 h-3" />
                          Set Cover
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="w-full py-1 rounded-lg bg-rose-600/90 text-white text-[10px] font-bold hover:bg-rose-700 transition flex items-center justify-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-xs text-slate-500">
            No gallery images added yet. Click images in the Sri Lanka Landmark Preset Library below
            to add them.
          </div>
        )}
      </div>

      {/* Preset Sri Lanka Landmark Library */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
              Sri Lanka Curated Landmark Photo Library
            </h3>
            <p className="text-xs text-slate-500">
              Click any verified high-resolution landmark to instantly add it to this package.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {PRESET_LIBRARY.map((preset) => {
            const isAlreadyAdded = gallery.includes(preset.src);
            const isCover = formData.image === preset.src;

            return (
              <div
                key={preset.label}
                onClick={() => handleSelectPresetForGallery(preset.src)}
                className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all ${
                  isAlreadyAdded
                    ? 'border-[#8069BF] ring-2 ring-[#8069BF]/20'
                    : 'border-slate-200 hover:border-[#8069BF] hover:shadow-md'
                }`}
              >
                <div className="aspect-4/3 overflow-hidden bg-slate-100">
                  <img
                    src={preset.src}
                    alt={preset.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-2 bg-white">
                  <div className="text-[11px] font-bold text-slate-800 truncate">
                    {preset.label}
                  </div>
                  <div className="text-[9px] text-slate-400 font-semibold">{preset.tag}</div>
                </div>

                {isAlreadyAdded && (
                  <div className="absolute top-1.5 right-1.5 bg-[#8069BF] text-white p-1 rounded-full shadow-xs">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                )}

                {isCover && (
                  <div className="absolute top-1.5 left-1.5 bg-[#C9A74D] text-[#1F1B26] text-[8px] font-black uppercase px-1.5 py-0.2 rounded-xs shadow-xs">
                    Cover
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
