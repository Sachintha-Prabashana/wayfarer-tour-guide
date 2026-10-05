import React, { useState } from 'react';
import { Building2, Phone, Mail, MapPin, Loader2, User } from 'lucide-react';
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
  useCreatePartnerMutation,
  useUpdatePartnerMutation,
} from '@/hooks/queries/usePartnersQuery';
import type { Partner } from '@/types/partner';

interface PartnerFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  partner?: Partner | null;
}

interface PartnerFormContentProps {
  partner?: Partner | null;
  onClose: () => void;
}

const PartnerFormContent: React.FC<PartnerFormContentProps> = ({
  partner,
  onClose,
}) => {
  const isEditing = !!partner;
  const [name, setName] = useState(partner?.name || '');
  const [phone, setPhone] = useState(partner?.phone || '');
  const [email, setEmail] = useState(partner?.email || '');
  const [companyName, setCompanyName] = useState(partner?.companyName || '');
  const [address, setAddress] = useState(partner?.address || '');
  const [isActive] = useState(partner?.isActive ?? true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreatePartnerMutation(() => onClose());
  const updateMutation = useUpdatePartnerMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Contact person name is required';
    if (!phone.trim()) newErrors.phone = 'WhatsApp/Phone number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      companyName: companyName.trim() || undefined,
      address: address.trim() || undefined,
      isActive,
    };

    if (isEditing && partner) {
      updateMutation.mutate({ id: partner.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <>
      <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <SheetTitle className="text-lg font-bold font-outfit text-[#1F1B26]">
              {isEditing ? `Edit Partner: ${partner.name}` : 'Register New Fleet Partner'}
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-500">
              Fleet partners supply on-demand chauffeured vehicles for WhatsApp dispatching.
            </SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-bold text-slate-700">
            Partner / Contact Person Name *
          </Label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              id="name"
              placeholder="e.g. Ruwan Jayawardena"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          {errors.name && <p className="text-rose-600 text-xs font-medium">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-xs font-bold text-slate-700">
            WhatsApp Phone Number * (Include Country Code)
          </Label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              id="phone"
              placeholder="+94771234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-9 rounded-xl font-mono text-xs"
            />
          </div>
          {errors.phone && <p className="text-rose-600 text-xs font-medium">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company" className="text-xs font-bold text-slate-700">
            Company / Fleet Agency Name (Optional)
          </Label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              id="company"
              placeholder="e.g. Lanka Cabs & Tours Pvt Ltd"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-bold text-slate-700">
            Email Address (Optional)
          </Label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              id="email"
              type="email"
              placeholder="partner@fleet.lk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address" className="text-xs font-bold text-slate-700">
            Base Location / Address (Optional)
          </Label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <Input
              id="address"
              placeholder="e.g. Colombo 03 / Kandy Hub"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="pl-9 rounded-xl text-xs"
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
            'Update Partner'
          ) : (
            'Save Partner'
          )}
        </Button>
      </SheetFooter>
    </>
  );
};

export const PartnerFormDrawer: React.FC<PartnerFormDrawerProps> = ({
  isOpen,
  onClose,
  partner,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        {isOpen && (
          <PartnerFormContent
            key={partner ? `edit-${partner.id}` : 'create'}
            partner={partner}
            onClose={onClose}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
