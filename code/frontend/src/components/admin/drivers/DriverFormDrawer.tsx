import React, { useState } from 'react';
import { UserSquare2, Phone, Award, Loader2, User } from 'lucide-react';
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
import { useCreateDriverMutation, useUpdateDriverMutation } from '@/hooks/queries/useDriversQuery';
import type { Driver } from '@/types/driver';

interface DriverFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  driver?: Driver | null;
}

interface DriverFormContentProps {
  driver?: Driver | null;
  onClose: () => void;
}

const DriverFormContent: React.FC<DriverFormContentProps> = ({ driver, onClose }) => {
  const isEditing = !!driver;
  const [name, setName] = useState(driver?.name || '');
  const [phone, setPhone] = useState(driver?.phone || '');
  const [licenseNumber, setLicenseNumber] = useState(driver?.licenseNumber || '');
  const [isActive] = useState(driver?.isActive ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateDriverMutation(() => onClose());
  const updateMutation = useUpdateDriverMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Chauffeur name is required';
    if (!phone.trim()) newErrors.phone = 'Mobile contact number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      licenseNumber: licenseNumber.trim() || undefined,
      isActive,
    };

    if (isEditing && driver) {
      updateMutation.mutate({ id: driver.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <>
      <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center">
            <UserSquare2 className="w-5 h-5" />
          </div>
          <div>
            <SheetTitle className="text-lg font-bold font-outfit text-[#1F1B26]">
              {isEditing ? `Edit Chauffeur: ${driver.name}` : 'Register In-House Chauffeur'}
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              Staff chauffeurs assigned to accompany tourists on guided itineraries.
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" required>
            Chauffeur Full Name
          </Label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="name"
              placeholder="e.g. Gamini Senanayake"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              error={Boolean(errors.name)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          <FormMessage error={errors.name} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone" required>
            Mobile Contact Number
          </Label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="phone"
              placeholder="+94712345678"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              error={Boolean(errors.phone)}
              className="pl-9 rounded-xl font-mono text-xs"
            />
          </div>
          <FormMessage error={errors.phone} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="license">
            Driving License / NTMI Registration Number (Optional)
          </Label>
          <div className="relative">
            <Award className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="license"
              placeholder="B-1234567-LK"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              className="pl-9 rounded-xl font-mono text-xs uppercase"
            />
          </div>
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
            'Update Driver'
          ) : (
            'Save Driver'
          )}
        </Button>
      </SheetFooter>
    </>
  );
};

export const DriverFormDrawer: React.FC<DriverFormDrawerProps> = ({
  isOpen,
  onClose,
  driver,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        {isOpen && (
          <DriverFormContent
            key={driver ? `edit-${driver.id}` : 'create'}
            driver={driver}
            onClose={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
