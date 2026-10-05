import React, { useState } from 'react';
import { SlidersHorizontal, Users, Briefcase, Upload, X, Loader2 } from 'lucide-react';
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
import {
  useCreateVehicleTypeMutation,
  useUpdateVehicleTypeMutation,
} from '@/hooks/queries/useVehicleTypesQuery';
import type { VehicleType } from '@/types/vehicleType';

interface VehicleTypeFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleType?: VehicleType | null;
}

interface VehicleTypeFormContentProps {
  vehicleType?: VehicleType | null;
  onClose: () => void;
}

const VehicleTypeFormContent: React.FC<VehicleTypeFormContentProps> = ({
  vehicleType,
  onClose,
}) => {
  const isEditing = !!vehicleType;
  const [name, setName] = useState(vehicleType?.name || '');
  const [capacity, setCapacity] = useState<number>(vehicleType?.capacity ?? 4);
  const [luggageCap, setLuggageCap] = useState<number>(vehicleType?.luggageCap ?? 2);
  const [isActive] = useState(vehicleType?.isActive ?? true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(vehicleType?.imageUrl || null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateVehicleTypeMutation(() => onClose());
  const updateMutation = useUpdateVehicleTypeMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Category name is required';
    if (!capacity || capacity < 1) newErrors.capacity = 'Capacity must be at least 1';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEditing && vehicleType) {
      updateMutation.mutate({
        id: vehicleType.id,
        data: {
          name: name.trim(),
          capacity: Number(capacity),
          luggageCap: Number(luggageCap),
          isActive,
          image: imageFile || undefined,
        },
      });
    } else {
      createMutation.mutate({
        name: name.trim(),
        capacity: Number(capacity),
        luggageCap: Number(luggageCap),
        isActive,
        image: imageFile || undefined,
      });
    }
  };

  return (
    <>
      <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <SheetTitle className="text-lg font-bold font-outfit text-[#1F1B26]">
              {isEditing ? `Edit Category: ${vehicleType.name}` : 'Create Vehicle Category'}
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              Define vehicle classes, standard capacities, and passenger luggage allowances.
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-bold text-slate-700">
            Category Name *
          </Label>
          <Input
            id="name"
            placeholder="e.g. Luxury Minivan (KDH)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl text-xs"
          />
          {errors.name && <p className="text-rose-600 text-xs font-medium">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="capacity" className="text-xs font-bold text-slate-700">
              Max Passenger Seats *
            </Label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <Input
                id="capacity"
                type="number"
                min="1"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="pl-9 rounded-xl text-xs font-bold"
              />
            </div>
            {errors.capacity && <p className="text-rose-600 text-xs font-medium">{errors.capacity}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="luggage" className="text-xs font-bold text-slate-700">
              Luggage Allowance
            </Label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <Input
                id="luggage"
                type="number"
                min="0"
                value={luggageCap}
                onChange={(e) => setLuggageCap(Number(e.target.value))}
                className="pl-9 rounded-xl text-xs font-bold"
              />
            </div>
          </div>
        </div>

        {/* Photo */}
        <div className="space-y-1.5 pt-2">
          <Label className="text-xs font-bold text-slate-700">Category Display Image</Label>
          {previewUrl && (
            <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 mb-2">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  setImageFile(null);
                  setPreviewUrl(null);
                }}
                className="absolute top-2 right-2 p-1 bg-black/60 text-white rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <label className="border-2 border-dashed border-slate-200 hover:border-[#8069BF]/50 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer bg-slate-50/50 hover:bg-white transition text-center">
            <Upload className="w-5 h-5 text-slate-400 mb-1" />
            <span className="text-xs font-bold text-slate-700">Upload category icon / image</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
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
            'Update Category'
          ) : (
            'Save Category'
          )}
        </Button>
      </SheetFooter>
    </>
  );
};

export const VehicleTypeFormDrawer: React.FC<VehicleTypeFormDrawerProps> = ({
  isOpen,
  onClose,
  vehicleType,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        {isOpen && (
          <VehicleTypeFormContent
            key={vehicleType ? `edit-${vehicleType.id}` : 'create'}
            vehicleType={vehicleType}
            onClose={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
