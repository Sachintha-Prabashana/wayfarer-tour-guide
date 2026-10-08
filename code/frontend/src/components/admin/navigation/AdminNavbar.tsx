import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Globe, LogOut, Loader2 } from 'lucide-react';
import { useCurrency } from '@/hooks/useCurrency';
import { SUPPORTED_COUNTRIES } from '@/data/currencyData';
import type { CurrencyCode } from '@/types/currency';
import { useAuthStore } from '@/stores/authStore';
import { useLogoutMutation } from '@/hooks/queries/useAuthQuery';
import { PUBLIC_ROUTES, ADMIN_ROUTES } from '@/routes/routePaths';

interface AdminNavbarProps {
  title?: string;
  onOpenMobileMenu?: () => void;
}

const getRouteMeta = (pathname: string): { title: string; subtitle: string } => {
  if (pathname.startsWith(ADMIN_ROUTES.BOOKINGS) || pathname.startsWith(ADMIN_ROUTES.QUOTES)) {
    return {
      title: 'Bookings & Inquiries Management',
      subtitle: 'Wayfarer Private Chauffeured Tours & Itinerary Pipeline',
    };
  }
  if (pathname.startsWith(ADMIN_ROUTES.TOURS)) {
    return {
      title: 'Tour & Itinerary Packages',
      subtitle: 'Signature catalog, day excursions, and custom tour packages',
    };
  }
  if (pathname.startsWith(ADMIN_ROUTES.FLEET)) {
    return {
      title: 'Chauffeured Fleet Management',
      subtitle: 'Luxury vehicles, licensed chauffeurs, and transit availability',
    };
  }
  if (pathname.startsWith(ADMIN_ROUTES.DESTINATIONS)) {
    return {
      title: 'Destinations & Geographic Hubs',
      subtitle: 'Sri Lanka regional attractions, hotels, and points of interest',
    };
  }
  if (pathname.startsWith(ADMIN_ROUTES.REVIEWS)) {
    return {
      title: 'Guest Reviews & Feedback',
      subtitle: 'Traveler ratings, verified testimonials, and moderation desk',
    };
  }
  if (pathname.startsWith(ADMIN_ROUTES.SETTINGS)) {
    return {
      title: 'Concierge & Operations Settings',
      subtitle: 'System parameters, currency defaults, and dispatch rules',
    };
  }
  return {
    title: 'Operations & Revenue Overview',
    subtitle: 'Real-time Month-to-Date performance & reservation telemetry',
  };
};

export const AdminNavbar: React.FC<AdminNavbarProps> = ({
  title,
  onOpenMobileMenu,
}) => {
  const { currentCurrency, setCurrency } = useCurrency();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation(() => {
    navigate(PUBLIC_ROUTES.HOME);
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const routeMeta = getRouteMeta(location.pathname);
  const activeTitle = title || routeMeta.title;
  const activeSubtitle = routeMeta.subtitle;

  const getInitials = (name?: string) => {
    if (!name) return 'SA';
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-[#1F1B26] font-outfit truncate">
              {activeTitle}
            </h1>
            <p className="text-[11px] text-[#79767D] hidden sm:block truncate">
              {activeSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Currency Switcher */}
          <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-xl border border-slate-200 text-xs">
            <Globe className="w-3.5 h-3.5 text-[#8069BF]" />
            <select
              value={currentCurrency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent font-bold text-[#1F1B26] focus:outline-none cursor-pointer"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c.code} value={c.currency}>
                  {c.currency} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Admin Profile & Logout */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-xl bg-[#8069BF]/15 text-[#8069BF] font-extrabold text-xs flex items-center justify-center border border-[#8069BF]/30 shadow-2xs shrink-0">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <span>{getInitials(user?.name || 'Super Admin')}</span>
              )}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-[#1F1B26] truncate max-w-[120px]">
                {user?.name || 'Super Admin'}
              </div>
              <div className="text-[10px] text-slate-400">
                {user?.role === 'ADMIN' ? 'Administrator' : user?.role || 'Wayfarer HQ'}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              title="Sign Out"
              className="ml-1 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer disabled:opacity-50"
            >
              {logoutMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
              ) : (
                <LogOut className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
