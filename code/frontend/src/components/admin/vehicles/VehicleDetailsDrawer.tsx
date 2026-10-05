import React from 'react';
import { Car, Building2, ShieldCheck, Users, Edit2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { Vehicle } from '@/types/vehicle';

interface VehicleDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: Vehicle | null;
  onEdit: (vehicle: Vehicle) => void;
}

export const VehicleDetailsDrawer: React.FC<VehicleDetailsDrawerProps> = ({
  isOpen,
  onClose,
  vehicle,
  onEdit,
}) => {
  if (!vehicle) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <SheetTitle className="text-xl font-bold font-outfit text-[#1F1B26]">
                  {vehicle.modelName}
                </SheetTitle>
                <SheetDescription className="text-xs font-mono font-bold text-slate-600">
                  {vehicle.licensePlate}
                </SheetDescription>
              </div>
            </div>

            <Badge
              variant="outline"
              className={
                vehicle.isActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
              }
            >
              {vehicle.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Images Carousel/Grid */}
          {vehicle.images && vehicle.images.length > 0 ? (
            <div className="grid grid-cols-2 gap-2">
              {vehicle.images.map((img, i) => (
                <div key={i} className="h-32 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                  <img src={img} alt="Vehicle preview" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="h-28 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-slate-400 text-xs">
              <Car className="w-8 h-8 text-slate-300 mb-1" />
              <span>No vehicle photos uploaded</span>
            </div>
          )}

          {/* Quick Specs Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Category</div>
              <div className="text-sm font-bold text-slate-900">{vehicle.vehicleType?.name || 'Standard'}</div>
              <div className="text-[11px] text-slate-500">Luggage: {vehicle.vehicleType?.luggageCap || 2} bags</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-[10px] font-bold uppercase text-slate-400">Passenger Capacity</div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#8069BF]" />
                <span>{vehicle.capacity} Seats</span>
              </div>
              <div className="text-[11px] text-slate-500">Air Conditioned</div>
            </div>
          </div>

          {/* Sourcing & Provider Info */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="text-[10px] font-bold uppercase text-slate-400">Ownership & Sourcing</div>
            {vehicle.source === 'OWN' ? (
              <div className="flex items-center gap-2 text-indigo-700 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Wayfarer In-House Fleet</span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#917122] font-bold">
                  <Building2 className="w-4 h-4" />
                  <span>Supplied by Partner: {vehicle.partner?.name || 'External Partner'}</span>
                </div>
                {vehicle.partner?.phone && (
                  <div className="text-slate-600 font-mono text-[11px]">
                    WhatsApp: {vehicle.partner.phone}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <SheetFooter className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <Button variant="outline" size="sm" onClick={onClose} className="rounded-xl text-xs">
            Close
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onClose();
              onEdit(vehicle);
            }}
            className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit Vehicle</span>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
