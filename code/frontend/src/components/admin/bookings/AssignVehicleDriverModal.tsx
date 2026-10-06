import React, { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Car, UserCheck, Check, Star, ShieldCheck, Loader2 } from 'lucide-react';
import type { BookingItem, AssignedVehicle, ChauffeurDriver } from '@/types/booking';
import { useVehiclesQuery } from '@/hooks/queries/useVehiclesQuery';
import { useDriversQuery } from '@/hooks/queries/useDriversQuery';
import { MOCK_CHAUFFEURS } from '@/data/mockDriversData';
import { FLEET_DATA } from '@/data/fleetData';

interface AssignVehicleDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingItem | null;
  onConfirmAssignment: (
    bookingId: string,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
  ) => void;
}

const AssignVehicleDriverForm: React.FC<{
  booking: BookingItem;
  onClose: () => void;
  onConfirmAssignment: (
    bookingId: string,
    vehicle: AssignedVehicle | null,
    driver: ChauffeurDriver | null,
  ) => void;
}> = ({ booking, onClose, onConfirmAssignment }) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    String(booking.assignedVehicle?.id || ''),
  );
  const [selectedDriverId, setSelectedDriverId] = useState<string>(
    String(booking.assignedDriver?.id || ''),
  );

  const { data: vehiclesData, isLoading: isLoadingVehicles } = useVehiclesQuery();
  const { data: driversData, isLoading: isLoadingDrivers } = useDriversQuery();

  // Combine backend vehicles or fallback to FLEET_DATA
  const availableVehicles: AssignedVehicle[] = useMemo(() => {
    if (vehiclesData?.data && vehiclesData.data.length > 0) {
      return vehiclesData.data.map((v) => ({
        id: String(v.id),
        name: v.modelName,
        category: 'van',
        regNumber: v.licensePlate,
        model: v.vehicleType?.name || 'Private Transport',
        capacityPax: `${v.capacity} Pax`,
        image: v.images?.[0] || undefined,
      }));
    }
    return FLEET_DATA.map((v) => ({
      id: v.id,
      name: v.name,
      category: v.category,
      regNumber:
        v.id === 'toyota-kdh'
          ? 'WP NC-4521'
          : v.id === 'land-cruiser-prado'
            ? 'WP CAG-8902'
            : v.id === 'mercedes-e-class'
              ? 'WP CBA-1109'
              : 'WP NB-7734',
      model: v.model,
      capacityPax: v.capacityPax,
      image: v.image,
    }));
  }, [vehiclesData]);

  // Combine backend drivers or fallback to MOCK_CHAUFFEURS
  const availableDrivers: ChauffeurDriver[] = useMemo(() => {
    if (driversData?.data && driversData.data.length > 0) {
      return driversData.data.map((d) => ({
        id: String(d.id),
        name: d.name,
        phone: d.phone,
        licenseNo: d.licenseNumber || 'SLTDA-CH-000',
        experienceYears: 7,
        languages: ['English', 'Sinhala'],
        rating: 4.9,
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
        status: d.isActive ? 'available' : 'off_duty',
      }));
    }
    return MOCK_CHAUFFEURS;
  }, [driversData]);

  const handleSave = () => {
    const chosenVehicle = availableVehicles.find((v) => String(v.id) === String(selectedVehicleId)) || null;
    const chosenDriver = availableDrivers.find((d) => String(d.id) === String(selectedDriverId)) || null;

    onConfirmAssignment(String(booking.id), chosenVehicle, chosenDriver);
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
            <DialogTitle>Vehicle & Chauffeur Assignment</DialogTitle>
            <DialogDescription>
              Assign operational resources for Booking #{booking.referenceId} (
              {booking.customerName})
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <div className="space-y-6 py-2">
        {/* Section 1: Choose Fleet Vehicle */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
              <Car className="w-4 h-4 text-[#8069BF]" />
              <span>1. Select Private Fleet Vehicle</span>
            </label>
            {booking.requestedVehicleType && (
              <span className="text-[11px] text-[#7C7296]">
                Guest requested:{' '}
                <strong className="text-[#8069BF]">{booking.requestedVehicleType}</strong>
              </span>
            )}
          </div>

          {isLoadingVehicles ? (
            <div className="py-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#8069BF]" />
              <span>Loading fleet vehicles...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {availableVehicles.map((vehicle) => {
                const isSelected = String(selectedVehicleId) === String(vehicle.id);
                return (
                  <div
                    key={vehicle.id}
                    onClick={() => setSelectedVehicleId(isSelected ? '' : String(vehicle.id))}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#8069BF] bg-[#8069BF]/10 ring-2 ring-[#8069BF]/20 shadow-xs'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-xs text-[#1F1B26]">{vehicle.name}</div>
                        <div className="text-[11px] text-[#79767D]">{vehicle.model}</div>
                      </div>
                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-[#8069BF] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <Badge variant="secondary" className="text-[10px] py-0 px-2">
                          {vehicle.capacityPax}
                        </Badge>
                      )}
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="font-mono text-slate-600 font-semibold bg-slate-100 px-2 py-0.5 rounded">
                        {vehicle.regNumber}
                      </span>
                      <span className="text-emerald-600 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Ready
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 2: Choose Chauffeur Guide */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-[#8069BF]" />
            <span>2. Select SLTDA Licensed Chauffeur Guide</span>
          </label>

          {isLoadingDrivers ? (
            <div className="py-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#8069BF]" />
              <span>Loading chauffeurs...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {availableDrivers.map((driver) => {
                const isSelected = String(selectedDriverId) === String(driver.id);
                return (
                  <div
                    key={driver.id}
                    onClick={() => setSelectedDriverId(isSelected ? '' : String(driver.id))}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 ${
                      isSelected
                        ? 'border-[#8069BF] bg-[#8069BF]/10 ring-2 ring-[#8069BF]/20 shadow-xs'
                        : 'border-slate-200/80 bg-white hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={driver.avatar}
                      alt={driver.name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#1F1B26] truncate">{driver.name}</h4>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-[#8069BF] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-slate-500">
                        <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          {driver.rating}
                        </span>
                        <span>•</span>
                        <span>{driver.experienceYears} yrs exp</span>
                      </div>

                      <div className="text-[10px] text-[#7C7296] truncate">
                        🗣️ {driver.languages?.join(', ')}
                      </div>

                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span className="font-mono">{driver.licenseNo}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <DialogFooter className="gap-2 sm:gap-0">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave} className="bg-[#8069BF] hover:bg-[#6752A5] text-white">
          Confirm & Save Assignments
        </Button>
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
  if (!booking) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AssignVehicleDriverForm
        key={booking.id}
        booking={booking}
        onClose={onClose}
        onConfirmAssignment={onConfirmAssignment}
      />
    </Dialog>
  );
};
