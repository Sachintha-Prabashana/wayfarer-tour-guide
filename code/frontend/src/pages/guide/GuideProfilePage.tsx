import React, { useState } from 'react';
import {
  ShieldCheck,
  Star,
  Award,
  Briefcase,
  Save,
} from 'lucide-react';
import {
  useGuidePortalProfileQuery,
  useUpdateGuidePortalProfileMutation,
} from '@/hooks/queries/useGuidePortalQuery';
import type { GuidePortalProfile } from '@/types/guide';

interface GuideProfileFormProps {
  profile: GuidePortalProfile;
}

const GuideProfileForm: React.FC<GuideProfileFormProps> = ({ profile }) => {
  const updateMutation = useUpdateGuidePortalProfileMutation();

  const [name, setName] = useState(profile.name || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [bio, setBio] = useState(profile.bio || '');
  const [languagesStr, setLanguagesStr] = useState(profile.languages?.join(', ') || 'English');
  const [specialtiesStr, setSpecialtiesStr] = useState(profile.specialties?.join(', ') || 'Cultural Heritage, Wildlife');
  const [experienceYears, setExperienceYears] = useState(profile.experienceYears || 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const languages = languagesStr
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);
    const specialties = specialtiesStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateMutation.mutate({
      name: name.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
      languages,
      specialties,
      experienceYears: Number(experienceYears),
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-serif font-bold text-slate-900">Guide Profile & Credentials</h1>
        <p className="text-xs text-slate-500 mt-1">
          Update your public tour guide credentials, language proficiencies, and contact details.
        </p>
      </div>

      {/* Hero Badge Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-24 h-24 rounded-2xl bg-slate-100 border-2 border-[#ca9e48] overflow-hidden shrink-0 flex items-center justify-center text-2xl font-bold text-[#ca9e48] shadow-md">
          {profile?.avatar ? (
            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
          ) : (
            profile?.name?.charAt(0) || 'G'
          )}
        </div>

        <div className="flex-1 space-y-2 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{profile?.name}</h2>
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-[#ca9e48] font-semibold mt-0.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  {profile?.sltdaLicenseNo ? `SLTDA Licensed: ${profile.sltdaLicenseNo}` : 'Verified Tour Guide'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-amber-900">
                {profile?.rating ? Number(profile.rating).toFixed(1) : '5.0'} / 5.0 Rating
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 pt-1">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-slate-400" />
              {profile?.experienceYears} Years Guiding Experience
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" />
              {profile?.completedTrips || 0} Tours Completed
            </span>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[11px] border-b border-slate-100 pb-3">
          Profile Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Phone / WhatsApp</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Languages Spoken (comma-separated)</label>
            <input
              type="text"
              value={languagesStr}
              onChange={(e) => setLanguagesStr(e.target.value)}
              placeholder="English, German, French..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Years of Experience</label>
            <input
              type="number"
              min={1}
              max={50}
              value={experienceYears}
              onChange={(e) => setExperienceYears(parseInt(e.target.value, 10) || 1)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Specialties / Focus Areas</label>
          <input
            type="text"
            value={specialtiesStr}
            onChange={(e) => setSpecialtiesStr(e.target.value)}
            placeholder="E.g. Wildlife Safaris, Cultural Triangle, Hiking, Bird Watching"
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Biography & Guest Welcome Message</label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell guests about your background, passion for Sri Lankan heritage, and tour style..."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
          />
        </div>

        <div className="flex items-center justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="px-6 py-2.5 bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export const GuideProfilePage: React.FC = () => {
  const { data: profile, isLoading } = useGuidePortalProfileQuery();

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-sm text-slate-400">
        Loading guide profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-sm text-slate-400">
        Profile not found
      </div>
    );
  }

  return <GuideProfileForm key={profile.id} profile={profile} />;
};
