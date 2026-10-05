import React from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { useDeleteDestinationMutation } from '@/hooks/queries/useDestinationsQuery';
import type { Destination } from '@/types/destination';

interface DestinationDeleteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  destination: Destination | null;
}

export const DestinationDeleteDrawer: React.FC<DestinationDeleteDrawerProps> = ({
  isOpen,
  onClose,
  destination,
}) => {
  const deleteMutation = useDeleteDestinationMutation(() => onClose());

  if (!destination) return null;

  const hasLinkedTours = (destination.toursCount ?? 0) > 0;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-6 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl border-l border-[#7C7296]/20"
      >
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <SheetTitle className="text-xl font-bold font-outfit text-[#1F1B26]">
              Delete "{destination.name}"?
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500 mt-1">
              This action will delete the destination record from the database.
            </SheetDescription>
          </div>

          {hasLinkedTours ? (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 space-y-1">
              <div className="font-bold">Deletion Protected by Backend:</div>
              <div>
                This destination has <strong>{destination.toursCount} linked tour(s)</strong>.
                The server will reject this deletion to maintain package integrity. Please unlink the tours first.
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              No tours are currently linked. Deletion can proceed safely.
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-slate-100 flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={deleteMutation.isPending}
            className="flex-1 rounded-xl text-xs"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={() => deleteMutation.mutate(destination.id)}
            disabled={deleteMutation.isPending}
            className="flex-1 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/30"
          >
            {deleteMutation.isPending ? (
              <div className="flex items-center justify-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Deleting...</span>
              </div>
            ) : (
              'Confirm Delete'
            )}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
