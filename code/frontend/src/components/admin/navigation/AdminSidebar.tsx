import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  Compass,
  Car,
  MapPin,
  Settings,
  Star,
  ExternalLink,
  LogOut,
  Loader2,
} from 'lucide-react';
import { ADMIN_ROUTES, PUBLIC_ROUTES } from '@/routes/routePaths';
import { cn } from '@/utils/cn';
import { useAuthStore } from '@/stores/authStore';
import { useLogoutMutation } from '@/hooks/queries/useAuthQuery';

interface AdminSidebarProps {
  unreadInquiriesCount?: number;
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  unreadInquiriesCount = 2,
  onCloseMobile,
}) => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation(() => {
    navigate(PUBLIC_ROUTES.HOME);
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const navItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      to: ADMIN_ROUTES.DASHBOARD,
      end: true,
    },
    {
      label: 'Bookings & Inquiries',
      icon: CalendarCheck,
      to: ADMIN_ROUTES.BOOKINGS,
      badge: unreadInquiriesCount > 0 ? `${unreadInquiriesCount} New` : undefined,
    },
    {
      label: 'Tour Packages',
      icon: Compass,
      to: ADMIN_ROUTES.TOURS,
    },
    {
      label: 'Chauffeured Fleet',
      icon: Car,
      to: ADMIN_ROUTES.FLEET,
    },
    {
      label: 'Destinations',
      icon: MapPin,
      to: ADMIN_ROUTES.DESTINATIONS,
    },
    {
      label: 'Reviews & Feedback',
      icon: Star,
      to: ADMIN_ROUTES.REVIEWS,
    },
    {
      label: 'Settings & Concierge',
      icon: Settings,
      to: ADMIN_ROUTES.SETTINGS,
    },
  ];

  const userInitials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'OP';

  return (
    <aside className="w-64 h-screen bg-[#1F1B26] text-white flex flex-col shrink-0 border-r border-[#7C7296]/20">
      {/* Brand Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <Link to={ADMIN_ROUTES.DASHBOARD} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8069BF] to-[#6752A5] flex items-center justify-center text-white shadow-md shadow-[#8069BF]/30">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="font-extrabold text-sm tracking-tight text-white font-outfit">
              WAYFARER
            </div>
            <div className="text-[10px] text-[#C9A74D] font-bold tracking-widest uppercase">
              Operations Desk
            </div>
          </div>
        </Link>
      </div>

      {/* Nav Links */}
      <div className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Main Administration
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group',
                  isActive
                    ? 'bg-[#8069BF] text-white shadow-lg shadow-[#8069BF]/25 font-bold'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white',
                )
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#C9A74D] text-[#1F1B26]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-4 border-t border-white/10 space-y-3 bg-white/[0.02]">
        <Link
          to={PUBLIC_ROUTES.HOME}
          target="_blank"
          className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-between transition"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-[#C9A74D]" />
            <span>View Public Website</span>
          </span>
          <span className="text-[10px] text-slate-500">↗</span>
        </Link>

        {/* User Card with Logout Button */}
        <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-xs">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8069BF] to-[#6752A5] border border-[#8069BF]/50 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs">
              {userInitials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-bold text-white text-xs truncate">
                {user?.name || 'Concierge Admin'}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {user?.role === 'ADMIN' ? 'Administrator' : user?.role || 'Staff'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            title="Sign Out of Operations Desk"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
          >
            {logoutMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin text-rose-400" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
