import React from 'react';
import { Car, Award, Wifi, ShieldCheck, UserCheck } from 'lucide-react';
import vanImg from '@/assets/images/van.jpg';

export const TourVehicleGuideInfo: React.FC = () => {
  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ede7f6] shadow-xs">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7a591e]">
          <Car className="w-4 h-4 text-[#ca9e48]" />
          <span>CHAUFFEURED PRIVATE FLEET & GUIDE</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
          Your Private Luxury Transport & Expert Chauffeur
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Image */}
        <div className="relative h-56 rounded-2xl overflow-hidden border border-[#ede7f6]">
          <img
            src={vanImg}
            alt="Private Chauffeured Luxury KDH Van"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <span className="text-xs font-bold bg-slate-900/90 text-[#e0bd58] px-2.5 py-1 rounded-md border border-slate-700/80">
              Toyota KDH Executive / Prado SUV
            </span>
          </div>
        </div>

        {/* Specs & Chauffeur Guarantees */}
        <div className="lg:col-span-2 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            Travel in ultimate peace of mind with your dedicated Sri Lanka Tourist Board (SLTDA)
            licensed Chauffeur-Guide. Every vehicle is meticulously maintained, climate-controlled,
            and equipped for long-distance comfort across Sri Lankan highways.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#faf7fc] border border-[#ede7f6]">
              <UserCheck className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#1F1B26]">Licensed Tourist Guide</h4>
                <p className="text-[11px] text-slate-500">
                  English speaking, background checked, and expert in island geography.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#faf7fc] border border-[#ede7f6]">
              <Wifi className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#1F1B26]">Onboard Wi-Fi & Cool Drinks</h4>
                <p className="text-[11px] text-slate-500">
                  Stay connected with high-speed internet & chilled bottled water.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#faf7fc] border border-[#ede7f6]">
              <ShieldCheck className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#1F1B26]">Full Passenger Insurance</h4>
                <p className="text-[11px] text-slate-500">
                  Comprehensive commercial vehicle and traveler liability coverage.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-[#faf7fc] border border-[#ede7f6]">
              <Award className="w-5 h-5 text-[#ca9e48] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#1F1B26]">Expressway & Fuel Included</h4>
                <p className="text-[11px] text-slate-500">
                  Zero hidden costs for highway tolls, driver meals, or fuel top-ups.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
