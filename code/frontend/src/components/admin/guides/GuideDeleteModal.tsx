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
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useDeleteGuideMutation } from '@/hooks/queries/useGuidesQuery';
import type { Guide } from '@/types/guide';

interface GuideDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  guide: Guide | null;
}

export const GuideDeleteModal: React.FC<GuideDeleteModalProps> = ({
  isOpen,
  onClose,
  guide,
}) => {
  const deleteMutation = useDeleteGuideMutation(() => onClose());

  if (!guide) return null;

  const handleDelete = () => {
    deleteMutation.mutate(guide.id);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-2">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-base font-extrabold text-[#1F1B26]">
            Delete Tour Guide Profile
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Are you sure you want to permanently delete the profile for{' '}
            <strong className="text-slate-800 font-semibold">{guide.name}</strong> (SLTDA:{' '}
            {guide.sltdaLicenseNo || 'N/A'})?
          </DialogDescription>
        </DialogHeader>

        <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-3 text-xs text-amber-900 space-y-1">
          <p className="font-bold">⚠️ Safeguard Policy:</p>
          <p className="text-[11px] text-amber-800">
            If this guide is currently assigned to any confirmed or historical bookings, deletion
            will be blocked. You can deactivate them instead.
          </p>
        </div>

        <DialogFooter className="gap-2 sm:gap-0 mt-2">
          <Button variant="ghost" size="sm" onClick={onClose} disabled={deleteMutation.isPending}>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold"
          >
            {deleteMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Delete Guide</span>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
