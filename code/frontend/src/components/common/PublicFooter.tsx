import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Compass, Share2, ShieldCheck, MessageCircle, Globe } from 'lucide-react';
import { PUBLIC_ROUTES, ADMIN_ROUTES } from '@/routes/routePaths.ts';
import { usePublicSettingsQuery } from '@/hooks/queries/useSettingsQuery';

export const PublicFooter: React.FC = () => {
  const { data: publicSettings } = usePublicSettingsQuery();
  const profile = publicSettings?.agencyProfile;

  const companyName = profile?.companyName || 'Wayfarer';
  const tagline = profile?.tagline || 'Curated luxury travel and bespoke tour operations crafting immersive Sri Lankan journeys.';
  const officeAddress = profile?.officeAddress || 'Galle Road, Colombo 03, Sri Lanka';
  const primaryPhone = profile?.primaryPhone || '+94 11 234 5678';
  const inquiryEmail = profile?.inquiryEmail || 'concierge@wayfarer.lk';
  const whatsappNumber = profile?.whatsappNumber || '+94 77 123 4567';
  const instagramUrl = profile?.instagramUrl;
  const tripAdvisorUrl = profile?.tripAdvisorUrl;
  const whatsappPhoneClean = whatsappNumber.replace(/[^0-9]/g, '');
  return (
    <footer className="bg-[#2a272a] text-[#d1cbd1] font-sans border-t border-[#3a363a]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <h3 className="font-bold text-2xl text-white tracking-tight">{companyName}</h3>
          <p className="text-sm leading-relaxed text-[#b5afb5] max-w-sm">
            {tagline}
          </p>
          {/* Action Icon Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="#tours"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
              }}
              aria-label="Explore Tours"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200"
            >
              <Compass className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${whatsappPhoneClean}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Concierge"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
              title="WhatsApp Concierge"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
            </a>
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            )}
            {tripAdvisorUrl && (
              <a
                href={tripAdvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TripAdvisor"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <Globe className="w-4 h-4" />
              </a>
            )}
            <button
              aria-label={`Share ${companyName}`}
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: `${companyName} Tours`, url: window.location.origin });
                }
              }}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <Link
              to={PUBLIC_ROUTES.QUOTE_REQUEST}
              aria-label="Contact Concierge"
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-[#d1cbd1] hover:text-white flex items-center justify-center transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Col 2: TOURS */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest">TOURS</h4>
          <ul className="space-y-3 text-sm text-[#b5afb5]">
            <li>
              <a
                href="#tours"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Cultural Triangle Heritage
              </a>
            </li>
            <li>
              <a
                href="#tours"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Ceylon Tea Highlands
              </a>
            </li>
            <li>
              <a
                href="#tours"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Yala & Wilpattu Safaris
              </a>
            </li>
            <li>
              <a
                href="#tours"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Southern Coastal Retreats
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: COMPANY */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest">COMPANY</h4>
          <ul className="space-y-3 text-sm text-[#b5afb5]">
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Our Philosophy
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Sustainability & Impact
              </a>
            </li>
            <li>
              <a
                href="#fleet"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Local Chauffeurs & Guides
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors"
              >
                Travel Dispatches
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: CONTACT */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest">CONTACT</h4>
          <ul className="space-y-3 text-sm text-[#b5afb5]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#ca9e48] shrink-0 mt-0.5" />
              <span>{officeAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#ca9e48] shrink-0" />
              <a href={`tel:${primaryPhone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors">
                {primaryPhone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#ca9e48] shrink-0" />
              <a href={`mailto:${inquiryEmail}`} className="hover:text-white transition-colors">
                {inquiryEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-[#3a363a] py-8 text-xs text-[#9c969c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {companyName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to={PUBLIC_ROUTES.HOME} className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to={PUBLIC_ROUTES.HOME} className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to={PUBLIC_ROUTES.QUOTE_REQUEST} className="hover:text-white transition-colors">
              Guest Protection
            </Link>
            <Link
              to={ADMIN_ROUTES.DASHBOARD}
              className="hover:text-white text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 opacity-70 hover:opacity-100"
              title="Staff & Management Portal"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Staff Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
