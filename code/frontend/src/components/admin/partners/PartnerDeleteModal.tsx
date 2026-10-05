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
import { useDeletePartnerMutation } from '@/hooks/queries/usePartnersQuery';
import type { Partner } from '@/types/partner';

interface PartnerDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  partner: Partner | null;
}

export const PartnerDeleteModal: React.FC<PartnerDeleteModalProps> = ({
  isOpen,
  onClose,
  partner,
}) => {
  const deleteMutation = useDeletePartnerMutation(() => onClose());

  if (!partner) return null;

  const hasVehicles = (partner.vehiclesCount ?? 0) > 0 || (partner.vehicles?.length ?? 0) > 0;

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
                Delete Partner "{partner.name}"?
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500">
                This will permanently remove the partner profile and their WhatsApp dispatch connectivity.
              </DialogDescription>
            </DialogHeader>

            {hasVehicles ? (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1 mt-3">
                <div className="font-semibold text-amber-900">
                  Note on Associated Fleet:
                </div>
                <div>
                  This partner is linked to <strong>{partner.vehiclesCount || partner.vehicles?.length} vehicle(s)</strong>.
                  Deleting this partner will unassign their vehicles.
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 mt-2">
                No active fleet records linked. Safe to delete.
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
            onClick={() => deleteMutation.mutate(partner.id)}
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
                <span>Delete Partner</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
