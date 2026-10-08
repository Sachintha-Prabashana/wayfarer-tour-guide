import React from 'react';
import { Phone, Award, Calendar, Edit2, ShieldCheck } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/Sheet';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Badge } from '@/components/ui/Badge';
import type { Driver } from '@/types/driver';

interface DriverDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  driver: Driver | null;
  onEdit: (driver: Driver) => void;
}

export const DriverDetailsDrawer: React.FC<DriverDetailsDrawerProps> = ({
  isOpen,
  onClose,
  driver,
  onEdit,
}) => {
  if (!driver) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg p-0 flex flex-col justify-between bg-white text-[#1F1B26] shadow-2xl"
      >
        <SheetHeader className="p-6 border-b border-slate-100 bg-[#F4F3F7]/50">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center font-bold text-lg font-outfit">
                {driver.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <SheetTitle className="text-xl font-bold font-outfit text-[#1F1B26]">
                  {driver.name}
                </SheetTitle>
                <SheetDescription className="text-xs text-slate-500">
                  Licensed Chauffeur & Tour Guide
                </SheetDescription>
              </div>
            </div>

            <Badge
              variant="outline"
              className={
                driver.isActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
              }
            >
              {driver.isActive ? 'Active Duty' : 'Inactive'}
            </Badge>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Chauffeur Credentials
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-mono font-bold text-slate-900">{driver.phone}</span>
              </div>
              {driver.licenseNumber && (
                <div className="flex items-center gap-2.5 text-slate-700">
                  <Award className="w-4 h-4 text-[#C9A74D] shrink-0" />
                  <span className="font-mono font-bold">License: {driver.licenseNumber}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5 text-slate-400 pt-2 border-t border-slate-200">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Enrolled on {new Date(driver.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-900 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-indigo-950">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Wayfarer Tourist Protocol Trained</span>
            </div>
            <p className="text-indigo-800 leading-relaxed text-[11px]">
              This chauffeur is authorized to operate luxury tourist coaches, vans, and private chauffeured sedans across all Sri Lankan administrative districts.
            </p>
          </div>
        </div>

        <SheetFooter className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <AdminButton variant="outline" size="sm" onClick={onClose} className="rounded-xl text-xs">
            Close
          </AdminButton>
          <AdminButton
            size="sm"
            onClick={() => {
              onClose();
              onEdit(driver);
            }}
            icon={<Edit2 className="w-3.5 h-3.5" />}
            className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white text-xs font-bold"
          >
            Edit Chauffeur
          </AdminButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
