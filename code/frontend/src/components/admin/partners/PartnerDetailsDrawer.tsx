import React from 'react';
import { Phone, Mail, MapPin, Calendar, Car, Edit2 } from 'lucide-react';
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
import { usePartnerDetailQuery } from '@/hooks/queries/usePartnersQuery';
import type { Partner } from '@/types/partner';

interface PartnerDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  partner: Partner | null;
  onEdit: (partner: Partner) => void;
}

export const PartnerDetailsDrawer: React.FC<PartnerDetailsDrawerProps> = ({
  isOpen,
  onClose,
  partner,
  onEdit,
}) => {
  const { data: detailData } = usePartnerDetailQuery(partner?.id);
  const currentPartner = detailData || partner;

  if (!currentPartner) return null;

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
                {currentPartner.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <SheetTitle className="text-xl font-bold font-outfit text-[#1F1B26]">
                  {currentPartner.name}
                </SheetTitle>
                <SheetDescription className="text-xs text-slate-500">
                  {currentPartner.companyName || 'Independent Fleet Provider'}
                </SheetDescription>
              </div>
            </div>

            <Badge
              variant="outline"
              className={
                currentPartner.isActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 font-bold'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
              }
            >
              {currentPartner.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Contact Details Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Contact & Location
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-mono font-bold text-slate-900">{currentPartner.phone}</span>
                <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                  WhatsApp Enabled
                </span>
              </div>
              {currentPartner.email && (
                <div className="flex items-center gap-2.5 text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{currentPartner.email}</span>
                </div>
              )}
              {currentPartner.address && (
                <div className="flex items-center gap-2.5 text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{currentPartner.address}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5 text-slate-400 pt-2 border-t border-slate-200">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Member since {new Date(currentPartner.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Linked Vehicles Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold font-outfit text-slate-900">
                <Car className="w-4 h-4 text-[#8069BF]" />
                <span>Linked Fleet Vehicles</span>
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                {currentPartner.vehicles?.length || currentPartner.vehiclesCount || 0} Registered
              </span>
            </div>

            {currentPartner.vehicles && currentPartner.vehicles.length > 0 ? (
              <div className="space-y-2">
                {currentPartner.vehicles.map((v) => (
                  <div
                    key={v.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between hover:border-[#8069BF]/40 transition"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">{v.modelName}</div>
                      <div className="text-[11px] font-mono text-slate-500">{v.licensePlate}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-600 font-semibold">
                        {v.capacity} Seats
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          v.isActive
                            ? 'text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'text-[10px] bg-slate-50 text-slate-400'
                        }
                      >
                        {v.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center border-2 border-dashed border-slate-200 rounded-2xl text-xs text-slate-400">
                No vehicles currently mapped to this partner.
              </div>
            )}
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
              onEdit(currentPartner);
            }}
            icon={<Edit2 className="w-3.5 h-3.5" />}
            className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white text-xs font-bold"
          >
            Edit Partner
          </AdminButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
