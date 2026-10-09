import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Car, UserCheck, Check, Star, ShieldCheck, Loader2, Compass, Phone } from 'lucide-react';
import type { BookingItem, AssignedVehicle, ChauffeurDriver, AssignedTourGuide } from '@/types/booking';
import { useVehiclesQuery } from '@/hooks/queries/useVehiclesQuery';
import { useDriversQuery } from '@/hooks/queries/useDriversQuery';
import { useGuidesQuery } from '@/hooks/queries/useGuidesQuery';

interface AssignVehicleDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingItem | null;
  onConfirmAssignment: (
    bookingId: string | number,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
    guide: AssignedTourGuide | null,
  ) => void;
}

const AssignVehicleDriverForm: React.FC<{
  booking: BookingItem;
  onClose: () => void;
  onConfirmAssignment: (
    bookingId: string | number,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
    guide: AssignedTourGuide | null,
  ) => void;
}> = ({ booking, onClose, onConfirmAssignment }) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    String(booking.assignedVehicle?.id || ''),
  );
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    String(booking.assignedDriver?.id || ''),
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    String(booking.assignedGuide?.id || ''),
  );

  // Live database queries
  const { data: vehiclesData, isLoading: isLoadingVehicles } = useVehiclesQuery();
  const { data: driversData, isLoading: isLoadingDrivers } = useDriversQuery();
  const { data: guidesData, isLoading: isLoadingGuides } = useGuidesQuery();

  const vehicles = vehiclesData?.data || [];
  const drivers = driversData?.data || [];
  const guides = guidesData?.data || [];

  const handleSave = () => {
    const rawVehicle = vehicles.find((v) => String(v.id) === String(selectedVehicleId));
    const rawDriver = drivers.find((d) => String(d.id) === String(selectedDriverId));
    const rawGuide = guides.find((g) => String(g.id) === String(selectedGuideId));

    const chosenVehicle: AssignedVehicle | null = rawVehicle
      ? {
          id: String(rawVehicle.id),
          name: rawVehicle.modelName,
          category: 'van',
          regNumber: rawVehicle.licensePlate,
          model: rawVehicle.vehicleType?.name || 'Chauffeured Vehicle',
          capacityPax: `${rawVehicle.capacity} Pax`,
          image: rawVehicle.images?.[0] || undefined,
        }
      : null;

    const chosenDriver: ChauffeurDriver | null = rawDriver
      ? {
          id: String(rawDriver.id),
          name: rawDriver.name,
          phone: rawDriver.phone,
          licenseNo: rawDriver.licenseNumber || 'Licensed Driver',
        }
      : null;

    const chosenGuide: AssignedTourGuide | null = rawGuide
      ? {
          id: String(rawGuide.id),
          name: rawGuide.name,
          phone: rawGuide.phone,
          email: rawGuide.email,
          sltdaLicenseNo: rawGuide.sltdaLicenseNo,
          guideType: rawGuide.guideType,
          languages: rawGuide.languages,
          avatar: rawGuide.avatar,
          rating: rawGuide.rating,
        }
      : null;

    onConfirmAssignment(booking.id, chosenVehicle, chosenDriver, chosenGuide);
    onClose();
  };

  return (
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <DialogTitle>Vehicle, Chauffeur & Tour Guide Assignment</DialogTitle>
            <DialogDescription>
              Assign operational resources for Booking #{booking.referenceId} ({booking.customerName})
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="space-y-6 py-2">
        {/* Requested Vehicle Banner */}
        {booking.requestedVehicleType && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-amber-800 font-bold uppercase text-[10px] tracking-wider">
                Customer Requested Tier:
              </span>
              <span className="font-extrabold text-[#7a591e]">
                {booking.requestedVehicleType}
              </span>
            </div>
            <span className="text-[10px] text-amber-700 font-medium">
              {booking.adultsCount + (booking.childrenCount || 0)} Total Guests ({booking.durationDays}d)
            </span>
          </div>
        )}

        {/* Section 1: Choose Fleet Vehicle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Car className="w-4 h-4 text-[#8069BF]" />
              <span>1. Select Fleet Vehicle</span>
            </label>
            {selectedVehicleId && (
              <button
                type="button"
                onClick={() => setSelectedVehicleId('')}
                className="text-[11px] text-rose-600 hover:underline font-semibold"
              >
                Clear selection
              </button>
            )}
          </div>

          {isLoadingVehicles ? (
            <div className="py-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#8069BF]" />
              <span>Loading fleet vehicles...</span>
            </div>
          ) : vehicles.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed text-center text-xs text-slate-400">
              No active fleet vehicles registered in database.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {vehicles.map((v) => {
                const isSelected = String(selectedVehicleId) === String(v.id);
                return (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVehicleId(String(v.id))}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 relative ${
                      isSelected
                        ? 'border-[#8069BF] bg-[#8069BF]/5 ring-2 ring-[#8069BF]/20 shadow-xs'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden shrink-0 border border-slate-200/60">
                      {v.images?.[0] ? (
                        <img src={v.images[0]} alt={v.modelName} className="w-full h-full object-cover" />
                      ) : (
                        <Car className="w-5 h-5 text-slate-400" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-[#1F1B26] truncate">{v.modelName}</div>
                      <div className="text-[11px] font-mono font-bold text-[#8069BF]">{v.licensePlate}</div>
                      <div className="text-[10px] text-slate-500 flex items-center gap-1.5">
                        <span>{v.capacity} Pax</span>
                        <span>•</span>
                        <span className="capitalize">{v.source}</span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#8069BF] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 2: Choose Chauffeur / Driver */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#8069BF]" />
              <span>2. Select Vehicle Driver / Chauffeur</span>
            </label>
            {selectedDriverId && (
              <button
                type="button"
                onClick={() => setSelectedDriverId('')}
                className="text-[11px] text-rose-600 hover:underline font-semibold"
              >
                Clear selection
              </button>
            )}
          </div>

          {isLoadingDrivers ? (
            <div className="py-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#8069BF]" />
              <span>Loading drivers...</span>
            </div>
          ) : drivers.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed text-center text-xs text-slate-400">
              No registered drivers found in database.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {drivers.map((d) => {
                const isSelected = String(selectedDriverId) === String(d.id);
                return (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDriverId(String(d.id))}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 relative ${
                      isSelected
                        ? 'border-[#8069BF] bg-[#8069BF]/5 ring-2 ring-[#8069BF]/20 shadow-xs'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8069BF]/20 to-[#6752A5]/20 flex items-center justify-center text-[#8069BF] font-extrabold text-sm shrink-0 border border-[#8069BF]/30">
                      {d.name.charAt(0)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-[#1F1B26] truncate">{d.name}</div>
                      <div className="text-[11px] text-slate-600 font-medium flex items-center gap-1">
                        <Phone className="w-3 h-3 text-[#8069BF]" />
                        <span>{d.phone}</span>
                      </div>
                      {d.licenseNumber && (
                        <div className="text-[10px] text-slate-400 font-mono">Lic: {d.licenseNumber}</div>
                      )}
                    </div>

                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#8069BF] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 3: Choose SLTDA Tour Guide (Optional) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-emerald-600" />
              <span>3. Select SLTDA Licensed Tour Guide (Optional)</span>
            </label>
            {selectedGuideId && (
              <button
                type="button"
                onClick={() => setSelectedGuideId('')}
                className="text-[11px] text-rose-600 hover:underline font-semibold"
              >
                Clear selection
              </button>
            )}
          </div>

          {isLoadingGuides ? (
            <div className="py-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Loading licensed tour guides...</span>
            </div>
          ) : guides.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed text-center text-xs text-slate-400">
              No tour guides registered yet. You can add them in the Guides Operations Desk.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {guides.map((g) => {
                const isSelected = String(selectedGuideId) === String(g.id);
                return (
                  <div
                    key={g.id}
                    onClick={() => setSelectedGuideId(String(g.id))}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 relative ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/20 shadow-xs'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center overflow-hidden shrink-0 border border-emerald-200">
                      {g.avatar ? (
                        <img src={g.avatar} alt={g.name} className="w-full h-full object-cover" />
                      ) : (
                        <Compass className="w-5 h-5 text-emerald-700" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-[#1F1B26] truncate">{g.name}</span>
                        <span className="text-[10px] text-amber-500 flex items-center font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline mr-0.5" />
                          {g.rating}
                        </span>
                      </div>
                      <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{g.sltdaLicenseNo || 'SLTDA Licensed'}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        🗣️ {g.languages?.slice(0, 3).join(', ') || 'English'}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <DialogFooter className="border-t pt-3 flex items-center justify-between sm:justify-between">
        <div className="text-xs text-slate-500">
          {(selectedVehicleId || selectedDriverId || selectedGuideId) ? (
            <span className="text-emerald-600 font-semibold">
              ✓ Resources ready to be assigned
            </span>
          ) : (
            <span>No resources selected</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <AdminButton variant="outline" size="sm" onClick={onClose}>
            Cancel
          </AdminButton>
          <AdminButton
            size="sm"
            onClick={handleSave}
            className="bg-[#8069BF] hover:bg-[#6752A5] text-white font-bold"
          >
            Confirm Assignment
          </AdminButton>
        </div>
      </DialogFooter>
    </DialogContent>
  );
};

export const AssignVehicleDriverModal: React.FC<AssignVehicleDriverModalProps> = ({
  isOpen,
  onClose,
  booking,
  onConfirmAssignment,
}) => {
  if (!isOpen || !booking) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AssignVehicleDriverForm
        key={`${booking.id}-${booking.assignedVehicle?.id || ''}-${booking.assignedDriver?.id || ''}-${booking.assignedGuide?.id || ''}`}
        booking={booking}
        onClose={onClose}
        onConfirmAssignment={onConfirmAssignment}
      />
    </Dialog>
  );
};
