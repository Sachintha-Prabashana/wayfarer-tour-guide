import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { FormMessage } from '@/components/ui/FormMessage';
import {
  useCreatePartnerMutation,
  useUpdatePartnerMutation,
} from '@/hooks/queries/usePartnersQuery';
import type { Partner } from '@/types/partner';
import {
  createPartnerSchema,
  type CreatePartnerSchemaInput,
} from '@/validations/partner.schema';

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

  const createMutation = useCreatePartnerMutation(() => onClose());
  const updateMutation = useUpdatePartnerMutation(() => onClose());
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePartnerSchemaInput>({
    resolver: zodResolver(createPartnerSchema),
    defaultValues: {
      name: partner?.name || '',
      phone: partner?.phone || '',
      email: partner?.email || '',
      companyName: partner?.companyName || '',
      address: partner?.address || '',
      isActive: partner?.isActive ?? true,
    },
  });

  const onFormSubmit = (data: CreatePartnerSchemaInput) => {
    const payload = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      email: data.email?.trim() || undefined,
      companyName: data.companyName?.trim() || undefined,
      address: data.address?.trim() || undefined,
      isActive: data.isActive,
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

      <form onSubmit={handleSubmit(onFormSubmit)} className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" required>
            Partner / Contact Person Name
          </Label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="name"
              placeholder="e.g. Ruwan Jayawardena"
              {...register('name')}
              error={Boolean(errors.name)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          <FormMessage error={errors.name?.message} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone" required>
            WhatsApp Phone Number (Include Country Code)
          </Label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="phone"
              placeholder="+94771234567"
              {...register('phone')}
              error={Boolean(errors.phone)}
              className="pl-9 rounded-xl font-mono text-xs"
            />
          </div>
          <FormMessage error={errors.phone?.message} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company">
            Company / Fleet Agency Name (Optional)
          </Label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="company"
              placeholder="e.g. Lanka Cabs & Tours Pvt Ltd"
              {...register('companyName')}
              error={Boolean(errors.companyName)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          <FormMessage error={errors.companyName?.message} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">
            Email Address (Optional)
          </Label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="email"
              type="email"
              placeholder="partner@fleet.lk"
              {...register('email')}
              error={Boolean(errors.email)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          <FormMessage error={errors.email?.message} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address">
            Base Location / Address (Optional)
          </Label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <Input
              id="address"
              placeholder="e.g. Colombo 03 / Kandy Hub"
              {...register('address')}
              error={Boolean(errors.address)}
              className="pl-9 rounded-xl text-xs"
            />
          </div>
          <FormMessage error={errors.address?.message} />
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
