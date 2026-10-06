import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Globe, User, LogOut, Loader2 } from 'lucide-react';
import { useCurrency } from '@/hooks/useCurrency';
import { SUPPORTED_COUNTRIES } from '@/data/currencyData';
import type { CurrencyCode } from '@/types/currency';
import { useAuthStore } from '@/stores/authStore';
import { useLogoutMutation } from '@/hooks/queries/useAuthQuery';
import { PUBLIC_ROUTES } from '@/routes/routePaths';

interface AdminNavbarProps {
  title?: string;
  onOpenMobileMenu?: () => void;
  unreadCount?: number;
}

export const AdminNavbar: React.FC<AdminNavbarProps> = ({
  title = 'Bookings & Inquiries Management',
  onOpenMobileMenu,
  unreadCount = 2,
}) => {
  const { currentCurrency, setCurrency } = useCurrency();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation(() => {
    navigate(PUBLIC_ROUTES.HOME);
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-extrabold text-[#1F1B26] font-outfit">
            {title}
          </h1>
          <p className="text-[11px] text-[#79767D] hidden sm:block">
            Wayfarer Private Chauffeured Tours & Itinerary Pipeline
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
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

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
          >
            <Bell className="w-4 h-4" />
          </button>
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8069BF] text-white font-extrabold text-[9px] flex items-center justify-center ring-2 ring-white">
              {unreadCount}
            </span>
          )}
        </div>

        {/* Admin Profile & Logout */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-xl bg-[#8069BF]/15 text-[#8069BF] font-bold text-xs flex items-center justify-center border border-[#8069BF]/30">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-bold text-[#1F1B26] truncate max-w-[120px]">
              {user?.name || 'Operations Lead'}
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
    </header>
  );
};
