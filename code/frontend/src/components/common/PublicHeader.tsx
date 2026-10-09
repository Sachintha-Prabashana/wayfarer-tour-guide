import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Compass, User, LogOut, LayoutDashboard } from 'lucide-react';
import { toast } from 'sonner';
import { PUBLIC_ROUTES, ADMIN_ROUTES } from '@/routes/routePaths';
import { CountryCurrencyPicker } from './CountryCurrencyPicker';
import { AuthDrawer } from '@/components/auth/AuthDrawer';
import { useAuthStore } from '@/stores/authStore';

export const PublicHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthDrawerOpen, setIsAuthDrawerOpen] = useState(false);
  const [authDefaultTab, setAuthDefaultTab] = useState<'login' | 'register'>('login');

  const { user, isAuthenticated, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  // Navbar section links mapping exclusively to home page sections
  const navLinks = [
    { label: 'Tours', sectionId: 'tours' },
    { label: 'Destinations', sectionId: 'destinations' },
    { label: 'Fleet', sectionId: 'fleet' },
    { label: 'Reviews', sectionId: 'reviews' },
    { label: 'About', sectionId: 'about' },
  ];

  const handleNavClick = (sectionId: string, e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    e.preventDefault();

    if (location.pathname !== PUBLIC_ROUTES.HOME) {
      navigate(PUBLIC_ROUTES.HOME);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const openAuthDrawer = (tab: 'login' | 'register') => {
    setAuthDefaultTab(tab);
    setIsAuthDrawerOpen(true);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    toast.info('You have been signed out.');
    navigate(PUBLIC_ROUTES.HOME);
  };

  const isStaff = user?.role === 'ADMIN' || user?.role === 'GUIDE';

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ').filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#F4F3F7]/95 backdrop-blur-md border-b border-[#7C7296]/20 transition-all shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to={PUBLIC_ROUTES.HOME}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-[#C9A74D]/30 group-hover:scale-105 transition-transform duration-200 shrink-0">
              <img src="/favicon.svg" alt="Wayfarer Brand Logo" className="w-full h-full object-cover" />
            </div>
            <div className="relative flex items-center">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#1F1B26] relative pb-0.5 group-hover:opacity-90 transition-opacity">
                Wayfarer
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#C9A74D] rounded-full" />
              </span>
              <span className="w-2 h-2 rounded-full bg-[#C9A74D] inline-block ml-1.5 mb-1.5 shadow-xs" />
            </div>
          </Link>

          {/* Desktop Navigation Links (Section Scroll Links Only) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={(e) => handleNavClick(link.sectionId, e)}
                className="text-xs font-bold text-[#79767D] hover:text-[#8069BF] transition-colors duration-200 uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                {/* Staff Dashboard Icon Link */}
                {isStaff && (
                  <Link
                    to={user.role === 'ADMIN' ? ADMIN_ROUTES.DASHBOARD : '/guide'}
                    className="group relative flex items-center justify-center h-10 w-10 rounded-full bg-white/80 hover:bg-white border border-stone-300/80 hover:border-stone-400 text-[#1F1B26] shadow-2xs transition-all duration-300 cursor-pointer"
                    title={user.role === 'ADMIN' ? 'Admin Dashboard' : 'Guide Portal'}
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#1F1B26] group-hover:scale-110 transition-transform duration-300" />
                  </Link>
                )}

                {/* User Initials Avatar & Logout */}
                <div className="flex items-center gap-1.5 h-10 pl-1.5 pr-1.5 rounded-full bg-white/80 border border-stone-300/80 shadow-2xs">
                  <div
                    className="w-7 h-7 rounded-full bg-[#1F1B26] text-[#C9A74D] flex items-center justify-center text-[11px] font-bold tracking-wider select-none"
                    title={`${user.name} (${user.role})`}
                  >
                    {getInitials(user.name)}
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    title={`Sign Out (${user.name})`}
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Sign In Expandable Icon Button */
              <button
                type="button"
                onClick={() => openAuthDrawer('login')}
                className="group relative flex items-center h-10 px-3 rounded-full bg-white/80 hover:bg-white border border-stone-300/80 hover:border-stone-400 text-[#1F1B26] shadow-2xs transition-all duration-300 overflow-hidden cursor-pointer"
                title="Account / Sign In"
              >
                <User className="w-4 h-4 text-[#1F1B26] shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs whitespace-nowrap text-xs font-bold uppercase tracking-wider text-[#1F1B26] transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 group-hover:ml-2">
                  Account
                </span>
              </button>
            )}

            {/* Plan a Tour Expandable Compass Icon Button */}
            <Link
              to={PUBLIC_ROUTES.CUSTOM_TOUR}
              className="group relative flex items-center h-10 px-3 rounded-full bg-[#C9A74D] hover:bg-[#b8973e] text-[#1F1B26] shadow-xs transition-all duration-300 overflow-hidden cursor-pointer"
              title="Plan a Tour"
            >
              <Compass className="w-4 h-4 text-[#1F1B26] shrink-0 group-hover:rotate-45 transition-transform duration-300" />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs whitespace-nowrap text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 group-hover:ml-2">
                Plan a Tour
              </span>
            </Link>

            <div className="h-4 w-px bg-stone-300 mx-0.5" />

            {/* Global Currency Switcher */}
            <CountryCurrencyPicker />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <CountryCurrencyPicker />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-stone-200 text-[#1F1B26] focus:outline-none shadow-xs cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#7C7296]/20 bg-[#F4F3F7]/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.sectionId}
                  href={`#${link.sectionId}`}
                  onClick={(e) => handleNavClick(link.sectionId, e)}
                  className="px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#1F1B26] hover:bg-white transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-4 border-t border-stone-200 flex flex-col gap-2.5">
              {isAuthenticated && user ? (
                <>
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-white rounded-xl border border-stone-200 shadow-2xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#1F1B26] text-[#C9A74D] flex items-center justify-center text-xs font-bold tracking-wider select-none">
                        {getInitials(user.name)}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-[#1F1B26]">{user.name}</span>
                        <span className="text-[10px] text-[#C9A74D] font-extrabold uppercase">{user.role}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="text-xs text-rose-600 font-semibold px-2 py-1 rounded hover:bg-rose-50 transition"
                    >
                      Sign Out
                    </button>
                  </div>
                  {isStaff && (
                    <Link
                      to={user.role === 'ADMIN' ? ADMIN_ROUTES.DASHBOARD : '/guide'}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white border border-stone-300 text-[#1F1B26] text-xs font-bold shadow-xs hover:border-stone-400 transition"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#1F1B26]" />
                      <span>{user.role === 'ADMIN' ? 'Admin Dashboard' : 'Guide Portal'}</span>
                    </Link>
                  )}
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthDrawer('login')}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white border border-stone-300 text-[#1F1B26] text-xs font-bold shadow-xs transition uppercase tracking-wider cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In / Account</span>
                </button>
              )}

              <Link
                to={PUBLIC_ROUTES.CUSTOM_TOUR}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#C9A74D] hover:bg-[#b8973e] text-[#1F1B26] text-xs font-extrabold uppercase tracking-wider shadow-md"
              >
                <Compass className="w-4 h-4" />
                <span>Plan a Tour</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Interactive Auth Side Drawer */}
      <AuthDrawer
        isOpen={isAuthDrawerOpen}
        onClose={() => setIsAuthDrawerOpen(false)}
        defaultTab={authDefaultTab}
      />
    </>
  );
};
