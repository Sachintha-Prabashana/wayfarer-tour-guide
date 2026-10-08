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
  type LucideIcon,
} from 'lucide-react';
import { ADMIN_ROUTES, PUBLIC_ROUTES } from '@/routes/routePaths';
import { cn } from '@/utils/cn';
import { useAuthStore } from '@/stores/authStore';
import { useLogoutMutation } from '@/hooks/queries/useAuthQuery';

interface AdminSidebarProps {
  onCloseMobile?: () => void;
}

interface NavItem {
  label: string;
  icon: LucideIcon;
  to: string;
  end?: boolean;
  badge?: string | number;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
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

  const navItems: NavItem[] = [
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
    : 'SA';

  return (
    <aside className="w-64 h-screen bg-white text-[#1F1B26] flex flex-col shrink-0 border-r border-slate-200/80 shadow-xs">
      {/* Brand Header */}
      <div className="p-5 sm:p-6 border-b border-slate-200/80 flex items-center justify-between">
        <Link to={ADMIN_ROUTES.DASHBOARD} className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8069BF] to-[#6752A5] flex items-center justify-center text-white shadow-md shadow-[#8069BF]/25 transition-transform group-hover:scale-105">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="font-extrabold text-sm tracking-tight text-[#1F1B26] font-outfit">
              WAYFARER
            </div>
            <div className="text-[10px] text-[#C9A74D] font-extrabold tracking-widest uppercase">
              Operations Desk
            </div>
          </div>
        </Link>
      </div>

      {/* Nav Links */}
      <div className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#79767D]">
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
                    ? 'bg-[#8069BF] text-white shadow-md shadow-[#8069BF]/25 font-bold'
                    : 'text-[#534E5D] hover:bg-slate-100/80 hover:text-[#1F1B26]',
                )
              }
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={cn(
                    'w-4 h-4 transition-transform group-hover:scale-110',
                    'text-current',
                  )}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#C9A74D] text-[#1F1B26] shadow-2xs">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-4 border-t border-slate-200/80 space-y-2.5 bg-slate-50/50">
        <Link
          to={PUBLIC_ROUTES.HOME}
          target="_blank"
          className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200/80 text-xs font-semibold text-[#534E5D] hover:text-[#1F1B26] flex items-center justify-between transition shadow-2xs"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-[#8069BF]" />
            <span>View Public Website</span>
          </span>
          <span className="text-[10px] text-slate-400">↗</span>
        </Link>

        {/* User Card with Logout Button */}
        <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white border border-slate-200/80 text-xs shadow-2xs">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-[#8069BF]/15 text-[#8069BF] font-extrabold text-xs flex items-center justify-center border border-[#8069BF]/30 shrink-0">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <span>{userInitials}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-bold text-[#1F1B26] text-xs truncate">
                {user?.name || 'Concierge Admin'}
              </div>
              <div className="text-[10px] text-[#79767D] truncate">
                {user?.role === 'ADMIN' ? 'Administrator' : user?.role || 'Operations Staff'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            title="Sign Out of Operations Desk"
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer shrink-0 disabled:opacity-50"
          >
            {logoutMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
