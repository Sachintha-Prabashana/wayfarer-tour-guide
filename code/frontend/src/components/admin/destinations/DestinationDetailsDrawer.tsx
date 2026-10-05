import React from 'react';
import { MapPin, Sparkles, Compass, Clock } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { useDestinationDetailQuery } from '@/hooks/queries/useDestinationsQuery';
import type { Destination } from '@/types/destination';

interface DestinationDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination | null;
  onEdit: (dest: Destination) => void;
}

export const DestinationDetailsDrawer: React.FC<DestinationDetailsDrawerProps> = ({
  isOpen,
  onClose,
  destination,
  onEdit,
}) => {
  const { data: destinationDetail, isLoading } = useDestinationDetailQuery(
    destination?.slug,
  );

  const dest = destinationDetail || destination;
  if (!dest) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col bg-white text-[#1F1B26] shadow-2xl border-l border-[#7C7296]/20 overflow-y-auto"
      >
        {/* Cover Photo */}
        <div className="relative h-56 bg-slate-900 shrink-0">
          {dest.imageUrl ? (
            <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500">
              <MapPin className="w-10 h-10" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B26] via-[#1F1B26]/40 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#8069BF] text-[10px] font-bold">
                {dest.region || 'Sri Lanka'}
              </span>
              {dest.isFeatured && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#C9A74D] text-[#1F1B26] text-[10px] font-extrabold flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> Featured Spotlight
                </span>
              )}
            </div>
            <SheetTitle className="text-2xl font-extrabold font-outfit text-white">{dest.name}</SheetTitle>
            <SheetDescription className="text-xs text-slate-300 font-mono">/{dest.slug}</SheetDescription>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Overview & Cultural Context
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 font-normal">
              {dest.description || 'No description entered yet for this destination.'}
            </p>
          </div>

          {/* Linked Tours Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#8069BF]" />
                <span>Linked Tour Packages ({destinationDetail?.tours?.length ?? dest.toursCount ?? 0})</span>
              </h3>
            </div>

            {isLoading ? (
              <div className="p-4 text-xs text-slate-400 text-center">Loading linked tours...</div>
            ) : destinationDetail?.tours && destinationDetail.tours.length > 0 ? (
              <div className="space-y-2">
                {destinationDetail.tours.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-xl border border-slate-100 bg-[#F4F3F7]/60 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#1F1B26]">{t.title}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {t.durationDays}D / {t.durationNights}N
                        </span>
                        {t.basePrice && <span>• ${t.basePrice} USD</span>}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 uppercase">
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-400">
                No active tour packages linked to this destination yet.
              </div>
            )}
          </div>

          {/* Quick Edit CTA */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(dest);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white transition cursor-pointer"
            >
              Edit Destination
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
