import React, { useState } from 'react';
import { Car, Upload, X, Loader2, Users, Building2, ShieldCheck } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { useCreateVehicleMutation, useUpdateVehicleMutation } from '@/hooks/queries/useVehiclesQuery';
import { useAdminVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
import { usePartnersQuery } from '@/hooks/queries/usePartnersQuery';
import type { Vehicle, VehicleSource } from '@/types/vehicle';

interface VehicleFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle?: Vehicle | null;
}

interface VehicleFormContentProps {
  vehicle?: Vehicle | null;
  onClose: () => void;
}

const VehicleFormContent: React.FC<VehicleFormContentProps> = ({
  vehicle,
  onClose,
}) => {
  const isEditing = !!vehicle;

  // Queries for Dropdowns
  const { data: vehicleTypes } = useAdminVehicleTypesQuery();
  const { data: partnersData } = usePartnersQuery({ limit: 100 });

  // Form State
  const [modelName, setModelName] = useState(vehicle?.modelName || '');
  const [licensePlate, setLicensePlate] = useState(vehicle?.licensePlate || '');
  const [capacity, setCapacity] = useState<number>(vehicle?.capacity ?? 4);
  const [source, setSource] = useState<VehicleSource>(vehicle?.source || 'OWN');
  const [vehicleTypeId, setVehicleTypeId] = useState<number>(
    vehicle?.vehicleTypeId || (vehicleTypes && vehicleTypes.length > 0 ? vehicleTypes[0].id : 1)
  );
  const [partnerId, setPartnerId] = useState<number | undefined>(vehicle?.partnerId || undefined);
  const [isActive] = useState(vehicle?.isActive ?? true);

  // Images state
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(vehicle?.images || []);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateVehicleMutation(() => onClose());
  const updateMutation = useUpdateVehicleMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setImageFiles((prev) => [...prev, ...files]);
      const newUrls = files.map((file) => URL.createObjectURL(file));
      setPreviewUrls((prev) => [...prev, ...newUrls]);
    }
  };

  const removeNewImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!modelName.trim()) newErrors.modelName = 'Model name is required';
    if (!licensePlate.trim()) newErrors.licensePlate = 'License plate is required';
    if (!capacity || capacity < 1) newErrors.capacity = 'Capacity must be at least 1 passenger';
    if (!vehicleTypeId) newErrors.vehicleTypeId = 'Please select a vehicle category';
    if (source === 'PARTNER' && !partnerId) newErrors.partnerId = 'Please link a partner for partner-sourced vehicles';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEditing && vehicle) {
      updateMutation.mutate({
        id: vehicle.id,
        data: {
          modelName: modelName.trim(),
          licensePlate: licensePlate.trim().toUpperCase(),
          capacity: Number(capacity),
          source,
          vehicleTypeId: Number(vehicleTypeId),
          partnerId: source === 'PARTNER' ? Number(partnerId) : undefined,
          isActive,
          images: imageFiles.length > 0 ? imageFiles : undefined,
        },
      });
    } else {
      createMutation.mutate({
        modelName: modelName.trim(),
        licensePlate: licensePlate.trim().toUpperCase(),
        capacity: Number(capacity),
        source,
        vehicleTypeId: Number(vehicleTypeId),
        partnerId: source === 'PARTNER' ? Number(partnerId) : undefined,
        isActive,
        images: imageFiles,
      });
    }
  };

  return (
    <>
      <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <SheetTitle className="text-lg font-bold font-outfit text-[#1F1B26]">
              {isEditing ? `Edit Vehicle: ${vehicle.licensePlate}` : 'Add Fleet Vehicle'}
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              Register company-owned or partner-supplied vehicles for tour assignments and dispatch.
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Source Selector Pills */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Vehicle Sourcing *</Label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSource('OWN')}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                source === 'OWN'
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Company Owned</span>
            </button>

            <button
              type="button"
              onClick={() => setSource('PARTNER')}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                source === 'PARTNER'
                  ? 'bg-[#C9A74D]/15 border-[#C9A74D]/40 text-[#917122] shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Partner Supplied</span>
            </button>
          </div>
        </div>

        {/* If Partner, select partner */}
        {source === 'PARTNER' && (
          <div className="space-y-1.5 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
            <Label htmlFor="partnerId" className="text-xs font-bold text-amber-900">
              Select Fleet Partner *
            </Label>
            <select
              id="partnerId"
              value={partnerId || ''}
              onChange={(e) => setPartnerId(Number(e.target.value) || undefined)}
              className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-amber-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#8069BF]"
            >
              <option value="">-- Choose Partner --</option>
              {partnersData?.data.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} {p.companyName ? `(${p.companyName})` : ''} - {p.phone}
                </option>
              ))}
            </select>
            {errors.partnerId && <p className="text-rose-600 text-xs font-medium">{errors.partnerId}</p>}
          </div>
        )}

        {/* Model Name & License Plate */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="modelName" className="text-xs font-bold text-slate-700">
              Model Name *
            </Label>
            <Input
              id="modelName"
              placeholder="e.g. Toyota KDH Super GL"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="rounded-xl text-xs"
            />
            {errors.modelName && <p className="text-rose-600 text-xs font-medium">{errors.modelName}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="licensePlate" className="text-xs font-bold text-slate-700">
              License Plate *
            </Label>
            <Input
              id="licensePlate"
              placeholder="WP CAC-1234"
              value={licensePlate}
              onChange={(e) => setLicensePlate(e.target.value)}
              className="rounded-xl text-xs font-mono uppercase"
            />
            {errors.licensePlate && <p className="text-rose-600 text-xs font-medium">{errors.licensePlate}</p>}
          </div>
        </div>

        {/* Vehicle Category & Passenger Capacity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="vehicleTypeId" className="text-xs font-bold text-slate-700">
              Category / Vehicle Type *
            </Label>
            <select
              id="vehicleTypeId"
              value={vehicleTypeId}
              onChange={(e) => setVehicleTypeId(Number(e.target.value))}
              className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#8069BF]"
            >
              {vehicleTypes?.map((vt) => (
                <option key={vt.id} value={vt.id}>
                  {vt.name} (Cap: {vt.capacity} Pax)
                </option>
              ))}
            </select>
            {errors.vehicleTypeId && <p className="text-rose-600 text-xs font-medium">{errors.vehicleTypeId}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="capacity" className="text-xs font-bold text-slate-700">
              Seat Capacity (Pax) *
            </Label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <Input
                id="capacity"
                type="number"
                min="1"
                max="70"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="pl-9 rounded-xl text-xs font-bold"
              />
            </div>
            {errors.capacity && <p className="text-rose-600 text-xs font-medium">{errors.capacity}</p>}
          </div>
        </div>

        {/* Vehicle Photos Upload */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <Label className="text-xs font-bold text-slate-700">Vehicle Photos</Label>

          {/* Existing Images */}
          {existingImages.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {existingImages.map((url, idx) => (
                <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-slate-200 group">
                  <img src={url} alt="Vehicle" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(idx)}
                    className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* New Preview Images */}
          {previewUrls.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {previewUrls.map((url, idx) => (
                <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden border border-emerald-300 group">
                  <img src={url} alt="New Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewImage(idx)}
                    className="absolute inset-0 bg-rose-600/70 text-white flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <label className="border-2 border-dashed border-slate-200 hover:border-[#8069BF]/50 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer bg-slate-50/50 hover:bg-white transition text-center">
            <Upload className="w-6 h-6 text-slate-400 mb-1" />
            <span className="text-xs font-bold text-slate-700">Click to upload vehicle photos</span>
            <span className="text-[10px] text-slate-400 mt-0.5">PNG, JPG, WebP up to 10 images</span>
            <input type="file" multiple accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>
      </form>

      <SheetFooter className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClose} disabled={isPending} className="rounded-xl text-xs">
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={isPending}
          className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white font-bold text-xs shadow-md shadow-[#8069BF]/20"
        >
          {isPending ? (
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </div>
          ) : isEditing ? (
            'Update Vehicle'
          ) : (
            'Save Vehicle'
          )}
        </Button>
      </SheetFooter>
    </>
  );
};

export const VehicleFormDrawer: React.FC<VehicleFormDrawerProps> = ({
  isOpen,
  onClose,
  vehicle,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        {isOpen && (
          <VehicleFormContent
            key={vehicle ? `edit-${vehicle.id}` : 'create'}
            vehicle={vehicle}
            onClose={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
