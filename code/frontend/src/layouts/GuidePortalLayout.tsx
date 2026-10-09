import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Calendar,
  User,
  LogOut,
  Menu,
  ShieldCheck,
  Briefcase,
  ExternalLink,
} from 'lucide-react';
import { useGuidePortalProfileQuery } from '@/hooks/queries/useGuidePortalQuery';
import { Sheet, SheetContent } from '@/components/ui/Sheet';
import { PUBLIC_ROUTES, GUIDE_ROUTES } from '@/routes/routePaths';

export const GuidePortalLayout: React.FC = () => {
  const navigate = useNavigate();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { data: profile, isLoading } = useGuidePortalProfileQuery();

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('auth_user');
    navigate(PUBLIC_ROUTES.HOME);
    window.location.reload();
  };

  const navItems = [
    { label: 'Dashboard', path: GUIDE_ROUTES.DASHBOARD, icon: Compass, end: true },
    { label: 'My Tours', path: GUIDE_ROUTES.ASSIGNMENTS, icon: Briefcase, end: false },
    { label: 'Schedule', path: GUIDE_ROUTES.CALENDAR, icon: Calendar, end: false },
    { label: 'Profile', path: GUIDE_ROUTES.PROFILE, icon: User, end: false },
  ];

  return (
    <div className="min-h-screen bg-[#F4F3F7] text-[#1F1B26] font-sans antialiased pb-20 md:pb-0 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white text-[#1F1B26] min-h-screen sticky top-0 shrink-0 border-r border-slate-200/80 shadow-xs">
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-200/80 flex items-center justify-between">
          <Link to={GUIDE_ROUTES.DASHBOARD} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-md shadow-[#8069BF]/20 border border-[#8069BF]/30 transition-transform group-hover:scale-105 shrink-0">
              <img src="/favicon.svg" alt="Wayfarer Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-extrabold text-sm tracking-tight text-[#1F1B26] font-outfit">
                WAYFARER
              </div>
              <div className="text-[10px] text-[#C9A74D] font-extrabold tracking-widest uppercase">
                Guide Portal
              </div>
            </div>
          </Link>
        </div>

        {/* Guide Quick Profile Card */}
        <div className="p-3 mx-3 my-3 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#8069BF]/15 text-[#8069BF] font-extrabold text-xs flex items-center justify-center border border-[#8069BF]/30 shrink-0 overflow-hidden">
            {profile?.avatar ? (
              <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
            ) : (
              profile?.name?.charAt(0) || 'G'
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-[#1F1B26] text-xs truncate">
              {isLoading ? 'Loading...' : profile?.name || 'Licensed Guide'}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-[#C9A74D] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{profile?.sltdaLicenseNo ? `SLTDA ${profile.sltdaLicenseNo}` : 'Verified Guide'}</span>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#79767D]">
            Field Guide Menu
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-[#8069BF] text-white shadow-md shadow-[#8069BF]/25 font-bold'
                    : 'text-[#534E5D] hover:bg-slate-100/80 hover:text-[#1F1B26]'
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-200/80 space-y-2 bg-slate-50/50">
          <Link
            to={PUBLIC_ROUTES.HOME}
            target="_blank"
            className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/80 text-xs font-semibold text-[#534E5D] hover:text-[#1F1B26] flex items-center justify-between transition shadow-2xs"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#8069BF]" />
              <span>Public Website</span>
            </span>
            <span className="text-[10px] text-slate-400">↗</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md text-[#1F1B26] px-4 py-3 border-b border-slate-200/80 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-[#8069BF]/30">
            <img src="/favicon.svg" alt="Wayfarer Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-extrabold text-xs tracking-tight text-[#1F1B26] font-outfit block leading-tight">
              WAYFARER
            </span>
            <span className="text-[9px] uppercase font-extrabold text-[#C9A74D] tracking-widest block">
              Guide Portal
            </span>
          </div>
        </div>

        <button
          onClick={() => setMobileDrawerOpen(true)}
          className="p-2 rounded-xl bg-slate-100 text-[#1F1B26] hover:bg-slate-200 transition"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile Drawer */}
      <Sheet open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
        <SheetContent side="left" className="p-0 w-64 bg-white text-[#1F1B26] border-r border-slate-200">
          <div className="p-5 border-b border-slate-200">
            <h3 className="font-bold text-[#1F1B26]">Guide Field Options</h3>
            <p className="text-xs text-[#79767D]">{profile?.name || 'Field Tour Guide'}</p>
          </div>
          <div className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setMobileDrawerOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#8069BF] text-white shadow-md shadow-[#8069BF]/25 font-bold'
                      : 'text-[#534E5D] hover:bg-slate-100/80 hover:text-[#1F1B26]'
                  }`
                }
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <Link
                to={PUBLIC_ROUTES.HOME}
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#534E5D] hover:bg-slate-100 rounded-xl"
              >
                <ExternalLink className="w-4 h-4 text-[#8069BF]" />
                Public Website
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 flex items-center justify-around py-2 px-1 text-[#79767D] shadow-lg">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-semibold transition ${
                isActive ? 'text-[#8069BF] font-bold' : 'hover:text-[#1F1B26]'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
