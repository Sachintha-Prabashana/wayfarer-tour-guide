import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Compass, Share2, ShieldCheck } from 'lucide-react';
import { PUBLIC_ROUTES, ADMIN_ROUTES } from '@/routes/routePaths.ts';

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-[#2a272a] text-[#d1cbd1] font-sans border-t border-[#3a363a]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <h3 className="font-bold text-2xl text-white tracking-tight">Wayfarer</h3>
          <p className="text-sm leading-relaxed text-[#b5afb5] max-w-sm">
            Curated luxury travel and bespoke tour operations crafting immersive Sri Lankan
            journeys.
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
            <button
              aria-label="Share Wayfarer"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'Wayfarer Tours', url: window.location.origin });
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
              <span>Galle Road, Colombo 03, Sri Lanka</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#ca9e48] shrink-0" />
              <a href="tel:+94112345678" className="hover:text-white transition-colors">
                +94 11 234 5678
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#ca9e48] shrink-0" />
              <a href="mailto:concierge@wayfarer.lk" className="hover:text-white transition-colors">
                concierge@wayfarer.lk
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="border-t border-[#3a363a] py-8 text-xs text-[#9c969c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Wayfarer. All rights reserved.</p>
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
