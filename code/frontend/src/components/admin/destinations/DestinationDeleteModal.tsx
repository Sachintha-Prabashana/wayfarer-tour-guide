import React from 'react';
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { useDeleteDestinationMutation } from '@/hooks/queries/useDestinationsQuery';
import type { Destination } from '@/types/destination';

interface DestinationDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination | null;
}

export const DestinationDeleteModal: React.FC<DestinationDeleteModalProps> = ({
  isOpen,
  onClose,
  destination,
}) => {
  const deleteMutation = useDeleteDestinationMutation(() => onClose());

  if (!destination) return null;

  const hasLinkedTours = (destination.toursCount ?? 0) > 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md p-6 bg-white border border-slate-100 shadow-2xl rounded-2xl">
        <div className="flex flex-col items-center text-center sm:text-left sm:flex-row sm:items-start gap-4 pt-2">
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shadow-inner">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div className="space-y-2 flex-1">
            <DialogHeader className="p-0 text-left">
              <DialogTitle className="text-xl font-bold font-outfit text-[#1F1B26]">
                Delete "{destination.name}"?
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500">
                This action is permanent and cannot be undone. The destination record will be permanently removed.
              </DialogDescription>
            </DialogHeader>

            {hasLinkedTours ? (
              <div className="p-3.5 rounded-xl bg-rose-50/90 border border-rose-200 text-xs text-rose-800 space-y-1 mt-3">
                <div className="font-semibold flex items-center gap-1.5 text-rose-900">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 inline-block" />
                  Deletion Protected by System:
                </div>
                <div className="leading-relaxed">
                  This destination is associated with <strong>{destination.toursCount} active tour(s)</strong>.
                  Please unlink or reassign those tours before deleting.
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 mt-2">
                No tours are currently linked. Safe to delete.
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="mt-6 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end border-t border-slate-100 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={deleteMutation.isPending}
            className="rounded-xl px-5 text-xs font-semibold text-slate-700 border-slate-200 hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => deleteMutation.mutate(destination.id)}
            disabled={deleteMutation.isPending}
            className="rounded-xl px-5 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/20 flex items-center justify-center gap-1.5"
          >
            {deleteMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Delete Destination</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
