import React, { useState } from 'react';
import { MessageSquare, ExternalLink, CheckCircle2, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { useCreateVehicleRequestMutation } from '@/hooks/queries/useVehicleRequestsQuery';
import type { Vehicle } from '@/types/vehicle';
import { toast } from 'sonner';

interface WhatsAppDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: {
    id: number;
    bookingReference: string;
    startDate: string;
  } | null;
  selectedVehicle: Vehicle | null;
}

export const WhatsAppDispatchModal: React.FC<WhatsAppDispatchModalProps> = ({
  isOpen,
  onClose,
  booking,
  selectedVehicle,
}) => {
  const [dispatchedUrl, setDispatchedUrl] = useState<string | null>(null);
  const dispatchMutation = useCreateVehicleRequestMutation();

  if (!booking || !selectedVehicle || !selectedVehicle.partner) return null;

  const handleDispatch = () => {
    dispatchMutation.mutate(
      {
        bookingId: booking.id,
        vehicleId: selectedVehicle.id,
      },
      {
        onSuccess: (data) => {
          setDispatchedUrl(data.whatsappUrl);
          window.open(data.whatsappUrl, '_blank');
        },
      },
    );
  };

  const handleCopyLink = () => {
    if (dispatchedUrl) {
      navigator.clipboard.writeText(dispatchedUrl);
      toast.success('WhatsApp dispatch link copied to clipboard!');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg p-6 bg-white rounded-2xl shadow-2xl border border-slate-100">
        <DialogHeader>
          <div className="flex items-center gap-2.5 text-emerald-600">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <DialogTitle className="text-xl font-bold font-outfit text-slate-900">
              WhatsApp Fleet Dispatch
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-slate-500 mt-1">
            Dispatch trip sourcing request for Booking <strong>#{booking.bookingReference}</strong> to Partner{' '}
            <strong>{selectedVehicle.partner.name}</strong>.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 my-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Partner:</span>
              <span className="font-bold text-slate-800">{selectedVehicle.partner.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">WhatsApp:</span>
              <span className="font-mono font-bold text-emerald-600">{selectedVehicle.partner.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Vehicle:</span>
              <span className="font-bold text-slate-800">
                {selectedVehicle.modelName} ({selectedVehicle.licensePlate})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Dates:</span>
              <span className="font-bold text-slate-800">
                {new Date(booking.startDate).toLocaleDateString()}
              </span>
            </div>
          </div>

          {dispatchedUrl && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-bold">Dispatch Token Generated!</span>
                </div>
                <AdminButton
                  size="sm"
                  variant="outline"
                  onClick={handleCopyLink}
                  icon={<Copy className="w-3 h-3" />}
                  className="h-7 text-[10px] border-emerald-300 text-emerald-700 hover:bg-emerald-100"
                >
                  Copy Link
                </AdminButton>
              </div>

              <div className="pt-1">
                <a
                  href={dispatchedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Chat in WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
          <AdminButton variant="outline" onClick={onClose} className="rounded-xl text-xs">
            Close
          </AdminButton>
          {!dispatchedUrl && (
            <AdminButton
              onClick={handleDispatch}
              disabled={dispatchMutation.isPending}
              isLoading={dispatchMutation.isPending}
              icon={<ExternalLink className="w-4 h-4" />}
              className="rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/30"
            >
              Send via WhatsApp
            </AdminButton>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
