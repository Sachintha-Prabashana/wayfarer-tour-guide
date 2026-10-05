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
import { useDeleteVehicleTypeMutation } from '@/hooks/queries/useVehicleTypesQuery';
import type { VehicleType } from '@/types/vehicleType';

interface VehicleTypeDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleType: VehicleType | null;
}

export const VehicleTypeDeleteModal: React.FC<VehicleTypeDeleteModalProps> = ({
  isOpen,
  onClose,
  vehicleType,
}) => {
  const deleteMutation = useDeleteVehicleTypeMutation(() => onClose());

  if (!vehicleType) return null;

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
                Delete Category "{vehicleType.name}"?
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500">
                Are you sure you want to remove this vehicle classification from the catalog?
              </DialogDescription>
            </DialogHeader>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 mt-2">
              Note: Categories with vehicles currently registered to them cannot be deleted.
            </div>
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
            onClick={() => deleteMutation.mutate(vehicleType.id)}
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
                <span>Delete Category</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
