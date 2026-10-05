import React, { useState } from 'react';
import { MessageSquare, ExternalLink, Loader2, CheckCircle2, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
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
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold">Dispatch Token Generated!</span>
              </div>
              <Button size="sm" variant="outline" onClick={handleCopyLink} className="h-7 text-[10px] gap-1">
                <Copy className="w-3 h-3" />
                Copy Link
              </Button>
            </div>
          )}
        </div>

        <DialogFooter className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
          <Button variant="outline" onClick={onClose} className="rounded-xl text-xs">
            Close
          </Button>
          <Button
            onClick={handleDispatch}
            disabled={dispatchMutation.isPending}
            className="rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/30 flex items-center gap-1.5"
          >
            {dispatchMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Request...</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
