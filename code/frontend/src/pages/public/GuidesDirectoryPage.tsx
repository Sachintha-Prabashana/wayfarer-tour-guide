import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Search,
  Star,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { usePublicGuidesQuery } from '@/hooks/queries/useGuidesQuery';
import { PUBLIC_ROUTES } from '@/routes/routePaths';

export const GuidesDirectoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  const { data: guidesResponse, isLoading } = usePublicGuidesQuery({
    search: searchTerm || undefined,
    language: selectedLanguage || undefined,
  });

  const guides = guidesResponse?.data || [];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative rounded-3xl bg-[#1c1924] text-white p-8 sm:p-14 overflow-hidden border border-slate-800 shadow-2xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#ca9e48]/25 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ca9e48]/20 text-[#ca9e48] text-xs font-bold uppercase tracking-wider border border-[#ca9e48]/30">
            <ShieldCheck className="w-4 h-4 text-[#ca9e48]" />
            SLTDA Licensed & Verified
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
            Meet Our Elite Tour Guides
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our certified Sri Lanka Tourism Development Authority (SLTDA) National and Chauffeur Guides bring rich cultural history, wildlife mastery, and warm hospitality to every journey.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search guides by name or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48] transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {['', 'English', 'German', 'French', 'Russian', 'Mandarin'].map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedLanguage === lang
                    ? 'bg-[#1c1924] text-[#ca9e48]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lang || 'All Languages'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="space-y-6">
        {isLoading ? (
          <div className="p-16 text-center text-slate-400">Loading guide team...</div>
        ) : guides.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Compass className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-700">No guides match your criteria</h3>
            <p className="text-xs text-slate-500">
              Try clearing language or search filters to view all licensed guides.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#ca9e48]/80 hover:shadow-lg transition flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-[#ca9e48]/40 overflow-hidden shrink-0 flex items-center justify-center font-bold text-lg text-[#ca9e48] shadow-sm">
                      {guide.avatar ? (
                        <img src={guide.avatar} alt={guide.name} className="w-full h-full object-cover" />
                      ) : (
                        guide.name.charAt(0)
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#ca9e48] transition truncate">
                        {guide.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-[#ca9e48] font-semibold mt-0.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">
                          {guide.sltdaLicenseNo ? `SLTDA ${guide.sltdaLicenseNo}` : 'Licensed Guide'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        <span>{Number(guide.rating || 5.0).toFixed(1)}</span>
                        <span className="text-slate-400 font-normal">
                          ({guide.completedTours || 0} tours)
                        </span>
                      </div>
                    </div>
                  </div>

                  {guide.bio && (
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {guide.bio}
                    </p>
                  )}

                  {/* Languages */}
                  {guide.languages && guide.languages.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Languages
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {guide.languages.map((lang, lIdx) => (
                          <span
                            key={lIdx}
                            className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Specialties */}
                  {guide.specialties && guide.specialties.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Specialties
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {guide.specialties.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200/50 text-[10px] font-medium"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">
                    {guide.experienceYears || 1} yrs experience
                  </span>
                  <Link
                    to={PUBLIC_ROUTES.CUSTOM_TOUR}
                    className="inline-flex items-center gap-1 font-bold text-[#ca9e48] hover:text-[#9a752b] transition"
                  >
                    Request on Tour <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
