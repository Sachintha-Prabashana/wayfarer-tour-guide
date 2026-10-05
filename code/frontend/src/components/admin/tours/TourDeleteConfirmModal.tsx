import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Trash2, Loader2 } from 'lucide-react';

import type { TourSummary } from '@/types/tour';

interface TourDeleteConfirmModalProps {
  isOpen: boolean;
  tour: TourSummary | null;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
}

export const TourDeleteConfirmModal: React.FC<TourDeleteConfirmModalProps> = ({
  isOpen,
  tour,
  onClose,
  onConfirm,
  isDeleting = false,
}) => {
  if (!tour) return null;

  const isPublished = tour.status === 'PUBLISHED';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-6 bg-white rounded-3xl shadow-2xl border border-slate-100">
        <DialogHeader className="space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto shadow-xs">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-xl font-extrabold text-[#1F1B26] text-center font-outfit">
            Delete Tour Package?
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-600 text-center leading-relaxed">
            Are you sure you want to permanently delete{' '}
            <strong className="text-slate-900 font-bold">"{tour.title}"</strong>? This will remove
            the package, its itinerary, and media settings from the platform.
          </DialogDescription>
        </DialogHeader>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl my-2 space-y-1.5 text-xs text-slate-600">
          <div className="flex justify-between">
            <span className="text-slate-500">Package ID:</span>
            <span className="font-mono font-bold text-slate-800">{tour.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Duration:</span>
            <span className="font-semibold text-slate-800">
              {tour.durationDays} Days /{' '}
              {tour.durationNights || (tour.durationDays > 1 ? tour.durationDays - 1 : 1)} Nights
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Status:</span>
            <span
              className={`font-bold ${
                isPublished ? 'text-emerald-600' : 'text-amber-600'
              }`}
            >
              {isPublished ? 'Published (Live)' : 'Draft'}
            </span>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 mt-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
            className="w-full sm:w-auto rounded-xl text-xs font-semibold"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="w-full sm:w-auto rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-sm flex items-center justify-center gap-1.5"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Yes, Delete Package</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
