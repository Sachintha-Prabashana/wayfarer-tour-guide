import React, { useState } from 'react';
import {
  KeyRound,
  Laptop,
  Smartphone,
  LogOut,
  Clock,
  MapPin,
  Lock,
  Loader2,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import {
  useUserSessionsQuery,
  useRevokeSessionMutation,
  useLogoutAllSessionsMutation,
  useChangePasswordMutation,
} from '@/hooks/queries/useSettingsQuery';

import { changePasswordSchema } from '@/validations/auth.schema';
import { validateInput } from '@/utils/validator';

export const AccountSecurityTab: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const { data: rawSessions, isLoading: sessionsLoading } = useUserSessionsQuery();
  const sessions = Array.isArray(rawSessions) ? rawSessions : [];
  const revokeMutation = useRevokeSessionMutation();
  const logoutAllMutation = useLogoutAllSessionsMutation();
  const changePasswordMutation = useChangePasswordMutation();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateInput(changePasswordSchema, {
      currentPassword,
      newPassword,
      confirmPassword,
    });

    if (!result.success) {
      setErrors(result.errors || {});
      return;
    }

    setErrors({});
    changePasswordMutation.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          setErrors({});
        },
      },
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. Account Profile Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">My Account & Security</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Personal administrator credentials, password security, and active device sessions.
          </p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-[#1F1B26] text-[#C9A74D] flex items-center justify-center font-bold text-sm">
            {user?.name?.slice(0, 2)?.toUpperCase() || 'SA'}
          </div>
          <div>
            <div className="text-sm font-bold text-[#1F1B26]">{user?.name}</div>
            <div className="text-xs text-slate-500">{user?.email}</div>
            <div className="text-[10px] text-[#8069BF] font-extrabold uppercase mt-0.5">{user?.role}</div>
          </div>
        </div>
      </div>

      {/* 2. Password Change Form */}
      <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-xl">
        <div className="flex items-center gap-2 mb-2">
          <KeyRound className="w-4 h-4 text-[#8069BF]" />
          <h4 className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider">Change Password</h4>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Current Password</label>
          <div className="relative">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                clearError('currentPassword');
              }}
              placeholder="Enter current password"
              className={`w-full h-10 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
                errors.currentPassword
                  ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                  : 'border-slate-200 focus:border-[#8069BF] bg-white'
              }`}
            />
          </div>
          {errors.currentPassword && (
            <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.currentPassword}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                clearError('newPassword');
              }}
              placeholder="Minimum 8 characters"
              className={`w-full h-10 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
                errors.newPassword
                  ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                  : 'border-slate-200 focus:border-[#8069BF] bg-white'
              }`}
            />
            {errors.newPassword && (
              <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.newPassword}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearError('confirmPassword');
              }}
              placeholder="Re-enter new password"
              className={`w-full h-10 px-3.5 rounded-xl border text-xs font-medium focus:outline-none transition ${
                errors.confirmPassword
                  ? 'border-rose-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25 bg-rose-50/30'
                  : 'border-slate-200 focus:border-[#8069BF] bg-white'
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-[11px] text-rose-500 font-medium mt-1">{errors.confirmPassword}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={changePasswordMutation.isPending}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1F1B26] hover:bg-black text-[#C9A74D] text-xs font-bold shadow-xs transition cursor-pointer disabled:opacity-50"
        >
          {changePasswordMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-3.5 h-3.5" />}
          <span>Update Password</span>
        </button>
      </form>

      {/* 3. Active Sessions Management */}
      <div className="pt-6 border-t border-slate-100 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Laptop className="w-4 h-4 text-[#8069BF]" />
            <h4 className="text-xs font-bold text-[#1F1B26] uppercase tracking-wider">Active Device Sessions</h4>
          </div>
          {sessions.length > 1 && (
            <button
              type="button"
              onClick={() => logoutAllMutation.mutate()}
              disabled={logoutAllMutation.isPending}
              className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out All Other Devices</span>
            </button>
          )}
        </div>

        {sessionsLoading ? (
          <div className="py-6 flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-[#8069BF]" />
            <span className="text-xs text-slate-500">Checking active sessions...</span>
          </div>
        ) : sessions.length === 0 ? (
          <p className="text-xs text-slate-500">No other active device sessions registered.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sessions.map((s) => {
              const isMobile = s.deviceType?.toLowerCase().includes('mobile');
              return (
                <div
                  key={s.id}
                  className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-100 text-[#1F1B26]">
                      {isMobile ? <Smartphone className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1F1B26] flex items-center gap-1.5">
                        <span>{s.deviceName || 'Web Session'}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span className="flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" /> {s.location || s.ipAddress || 'Active'}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Clock className="w-3 h-3" /> {new Date(s.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => revokeMutation.mutate(s.id)}
                    disabled={revokeMutation.isPending}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    title="Terminate Session"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
