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
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-20 md:pb-0 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#1c1924] text-slate-200 min-h-screen sticky top-0 shrink-0 border-r border-slate-800/80">
        <div className="p-5 border-b border-slate-800/60 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ca9e48] to-[#9a752b] flex items-center justify-center text-slate-900 shadow-md">
              <Compass className="w-5 h-5 text-[#1c1924]" />
            </div>
            <div>
              <span className="font-serif font-bold text-white tracking-wide text-base block leading-tight">
                WAYFARER
              </span>
              <span className="text-[10px] uppercase font-semibold text-[#ca9e48] tracking-widest block">
                Guide Portal
              </span>
            </div>
          </Link>
        </div>

        {/* Guide Quick Profile Card */}
        <div className="p-4 mx-3 my-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-slate-700 border-2 border-[#ca9e48]/60 overflow-hidden shrink-0 flex items-center justify-center font-bold text-[#ca9e48]">
              {profile?.avatar ? (
                <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                profile?.name?.charAt(0) || 'G'
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white text-sm truncate">{isLoading ? 'Loading...' : profile?.name || 'Licensed Guide'}</p>
              <div className="flex items-center gap-1 text-[11px] text-[#ca9e48]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{profile?.sltdaLicenseNo ? `SLTDA ${profile.sltdaLicenseNo}` : 'Verified Guide'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#ca9e48] text-[#1c1924] font-bold shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/60 space-y-2">
          <Link
            to={PUBLIC_ROUTES.HOME}
            className="flex items-center justify-between px-3 py-2 text-xs text-slate-400 hover:text-white transition"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-30 bg-[#1c1924] text-white px-4 py-3 border-b border-slate-800 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#ca9e48] flex items-center justify-center text-[#1c1924]">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif font-bold text-sm tracking-wide block leading-tight">
              WAYFARER
            </span>
            <span className="text-[9px] uppercase font-semibold text-[#ca9e48] tracking-widest block">
              Guide Portal
            </span>
          </div>
        </div>

        <button
          onClick={() => setMobileDrawerOpen(true)}
          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile Drawer */}
      <Sheet open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
        <SheetContent side="left" className="p-0 w-64 bg-[#1c1924] text-white border-r border-slate-800">
          <div className="p-5 border-b border-slate-800">
            <h3 className="font-bold text-[#ca9e48]">Guide Field Options</h3>
            <p className="text-xs text-slate-400">{profile?.name || 'Field Tour Guide'}</p>
          </div>
          <div className="p-4 space-y-2">
            <Link
              to={PUBLIC_ROUTES.HOME}
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 rounded-lg"
            >
              <ExternalLink className="w-4 h-4" />
              Public Website
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1c1924]/95 backdrop-blur-md border-t border-slate-800 flex items-center justify-around py-2 px-1 text-slate-400 shadow-xl">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium transition ${
                isActive ? 'text-[#ca9e48] font-bold' : 'hover:text-slate-200'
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
