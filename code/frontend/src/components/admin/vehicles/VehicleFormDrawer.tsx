import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { FormMessage } from '@/components/ui/FormMessage';
import { useCreateVehicleMutation, useUpdateVehicleMutation } from '@/hooks/queries/useVehiclesQuery';
import { useAdminVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
import { usePartnersQuery } from '@/hooks/queries/usePartnersQuery';
import type { Vehicle } from '@/types/vehicle';
import {
  createVehicleSchema,
  type CreateVehicleSchemaInput,
} from '@/validations/vehicle.schema';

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

  // Images state
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(vehicle?.images || []);

  const createMutation = useCreateVehicleMutation(() => onClose());
  const updateMutation = useUpdateVehicleMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateVehicleSchemaInput>({
    resolver: zodResolver(createVehicleSchema),
    defaultValues: {
      modelName: vehicle?.modelName || '',
      licensePlate: vehicle?.licensePlate || '',
      capacity: vehicle?.capacity ?? 4,
      source: vehicle?.source || 'OWN',
      vehicleTypeId: vehicle?.vehicleTypeId || (vehicleTypes?.[0]?.id ?? 1),
      partnerId: vehicle?.partnerId || null,
      isActive: vehicle?.isActive ?? true,
    },
  });

  const watchedSource = watch('source');

  useEffect(() => {
    if (vehicleTypes && vehicleTypes.length > 0 && !vehicle) {
      setValue('vehicleTypeId', vehicleTypes[0].id);
    }
  }, [vehicleTypes, vehicle, setValue]);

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

  const onFormSubmit = (data: CreateVehicleSchemaInput) => {
    if (isEditing && vehicle) {
      updateMutation.mutate({
        id: vehicle.id,
        data: {
          modelName: data.modelName,
          licensePlate: data.licensePlate,
          capacity: data.capacity,
          source: data.source,
          vehicleTypeId: data.vehicleTypeId,
          partnerId: data.source === 'PARTNER' ? (data.partnerId ?? undefined) : undefined,
          isActive: data.isActive,
          images: imageFiles.length > 0 ? imageFiles : undefined,
        },
      });
    } else {
      createMutation.mutate({
        modelName: data.modelName,
        licensePlate: data.licensePlate,
        capacity: data.capacity,
        source: data.source,
        vehicleTypeId: data.vehicleTypeId,
        partnerId: data.source === 'PARTNER' ? (data.partnerId ?? undefined) : undefined,
        isActive: data.isActive,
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

      <form onSubmit={handleSubmit(onFormSubmit)} className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Source Selector Pills */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-slate-700">Vehicle Sourcing *</Label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setValue('source', 'OWN', { shouldValidate: true });
                setValue('partnerId', null, { shouldValidate: true });
              }}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                watchedSource === 'OWN'
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Company Owned</span>
            </button>

            <button
              type="button"
              onClick={() => setValue('source', 'PARTNER', { shouldValidate: true })}
              className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                watchedSource === 'PARTNER'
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
        {watchedSource === 'PARTNER' && (
          <div className="space-y-1.5 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
            <Label htmlFor="partnerId" className="text-xs font-bold text-amber-900">
              Select Fleet Partner *
            </Label>
            <select
              id="partnerId"
              {...register('partnerId', {
                setValueAs: (v) => (v === '' || v === null ? null : Number(v)),
              })}
              className={`w-full text-xs font-semibold px-3 py-2 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-[#8069BF] ${
                errors.partnerId ? 'border-rose-500 bg-rose-50/50' : 'border-amber-300'
              }`}
            >
              <option value="">-- Choose Partner --</option>
              {partnersData?.data.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} {p.companyName ? `(${p.companyName})` : ''} - {p.phone}
                </option>
              ))}
            </select>
            <FormMessage error={errors.partnerId?.message} />
          </div>
        )}

        {/* Model Name & License Plate */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="modelName" required>
              Model Name
            </Label>
            <Input
              id="modelName"
              placeholder="e.g. Toyota KDH Super GL"
              {...register('modelName')}
              error={Boolean(errors.modelName)}
              className="rounded-xl text-xs"
            />
            <FormMessage error={errors.modelName?.message} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="licensePlate" required>
              License Plate
            </Label>
            <Input
              id="licensePlate"
              placeholder="WP CAC-1234"
              {...register('licensePlate')}
              error={Boolean(errors.licensePlate)}
              className="rounded-xl text-xs font-mono uppercase"
            />
            <FormMessage error={errors.licensePlate?.message} />
          </div>
        </div>

        {/* Vehicle Category & Passenger Capacity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="vehicleTypeId" required>
              Category / Vehicle Type
            </Label>
            <select
              id="vehicleTypeId"
              {...register('vehicleTypeId', { valueAsNumber: true })}
              className={`w-full text-xs font-semibold px-3 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-[#8069BF] ${
                errors.vehicleTypeId ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200'
              }`}
            >
              {vehicleTypes?.map((vt) => (
                <option key={vt.id} value={vt.id}>
                  {vt.name} (Cap: {vt.capacity} Pax)
                </option>
              ))}
            </select>
            <FormMessage error={errors.vehicleTypeId?.message} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="capacity" required>
              Seat Capacity (Pax)
            </Label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
              <Input
                id="capacity"
                type="number"
                min="1"
                max="70"
                {...register('capacity', { valueAsNumber: true })}
                error={Boolean(errors.capacity)}
                className="pl-9 rounded-xl text-xs font-bold"
              />
            </div>
            <FormMessage error={errors.capacity?.message} />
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
          onClick={handleSubmit(onFormSubmit)}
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
