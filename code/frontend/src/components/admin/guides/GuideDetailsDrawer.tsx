import React from 'react';
import {
  Compass,
  Phone,
  Mail,
  ShieldCheck,
  Star,
  Languages,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/Sheet';
import { Badge } from '@/components/ui/Badge';
import { useGuideDetailQuery } from '@/hooks/queries/useGuidesQuery';
import type { Guide } from '@/types/guide';

interface GuideDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  guide: Guide | null;
}

export const GuideDetailsDrawer: React.FC<GuideDetailsDrawerProps> = ({
  isOpen,
  onClose,
  guide: initialGuide,
}) => {
  const { data: guideDetail } = useGuideDetailQuery(initialGuide?.id || null);
  const guide = guideDetail || initialGuide;

  if (!guide) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto p-6 space-y-6">
        <SheetHeader className="space-y-1 text-left border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center overflow-hidden border border-emerald-200 shrink-0">
              {guide.avatar ? (
                <img src={guide.avatar} alt={guide.name} className="w-full h-full object-cover" />
              ) : (
                <Compass className="w-7 h-7 text-emerald-700" />
              )}
            </div>
            <div>
              <SheetTitle className="text-lg font-black text-[#1F1B26] font-outfit">
                {guide.name}
              </SheetTitle>
              <SheetDescription className="text-xs text-slate-500 flex items-center gap-1.5">
                <span className="font-semibold text-emerald-700">{guide.guideType?.replace('_', ' ')}</span>
                <span>•</span>
                <span className="text-amber-500 font-bold flex items-center">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 inline mr-0.5" />
                  {guide.rating}
                </span>
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* Credentials & SLTDA Verification */}
        <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              SLTDA License
            </span>
            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-[10px] font-extrabold gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </Badge>
          </div>

          <div className="space-y-1">
            <div className="font-mono font-bold text-sm text-[#1F1B26]">
              {guide.sltdaLicenseNo || 'SLTDA/NTG-PENDING'}
            </div>
            <div className="text-xs text-slate-500">
              {guide.experienceYears} Years of active guiding experience in Sri Lanka
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Contact Channels
          </h4>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2.5 text-slate-700">
              <Phone className="w-4 h-4 text-[#8069BF]" />
              <span className="font-semibold">{guide.phone}</span>
            </div>
            {guide.email && (
              <div className="flex items-center gap-2.5 text-slate-700">
                <Mail className="w-4 h-4 text-[#8069BF]" />
                <span>{guide.email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Languages & Specialties */}
        <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Languages className="w-4 h-4 text-[#8069BF]" />
            <span>Spoken Languages</span>
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {guide.languages && guide.languages.length > 0 ? (
              guide.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-1 rounded-xl text-xs font-bold bg-[#8069BF]/10 text-[#8069BF] border border-[#8069BF]/20"
                >
                  {lang}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">English</span>
            )}
          </div>

          {guide.specialties && guide.specialties.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <h5 className="text-[11px] font-bold text-slate-500 uppercase">Guiding Specialties</h5>
              <div className="flex flex-wrap gap-1">
                {guide.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bio */}
        {guide.bio && (
          <div className="space-y-1.5 bg-white p-4 rounded-2xl border border-slate-200/80 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
              Biography & Tour Style
            </h4>
            <p className="text-slate-600 leading-relaxed">{guide.bio}</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
