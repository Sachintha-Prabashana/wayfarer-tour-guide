import { api } from './apiClient';
import type {
  SystemSettingsState,
  AgencyProfile,
  BookingPolicies,
  DispatchRules,
  UserSessionItem,
  StaffUser,
  PublicSettings,
} from '@/types/settings.types';

export const settingsService = {
  // Settings
  getAllSettings: async (): Promise<SystemSettingsState> => {
    const res = await api.get('/settings/all');
    return res.data?.data ?? res.data;
  },

  getPublicSettings: async (): Promise<PublicSettings> => {
    const res = await api.get('/settings/public');
    return res.data?.data ?? res.data;
  },

  updateAgencyProfile: async (payload: AgencyProfile) => {
    const res = await api.put('/settings/agency-profile', payload);
    return res.data?.data ?? res.data;
  },

  updateBookingPolicies: async (payload: BookingPolicies) => {
    const res = await api.put('/settings/booking-policies', payload);
    return res.data?.data ?? res.data;
  },

  updateDispatchRules: async (payload: DispatchRules) => {
    const res = await api.put('/settings/dispatch-rules', payload);
    return res.data?.data ?? res.data;
  },

  // Sessions
  getUserSessions: async (): Promise<UserSessionItem[]> => {
    const res = await api.get('/auth/sessions');
    const sessions = res.data?.data ?? res.data;
    return Array.isArray(sessions) ? sessions : [];
  },

  revokeSession: async (sessionId: number): Promise<{ message: string }> => {
    const res = await api.delete(`/auth/sessions/${sessionId}`);
    return res.data?.data ?? res.data;
  },

  logoutAllSessions: async (): Promise<{ message: string }> => {
    const res = await api.post('/auth/logout-all');
    return res.data?.data ?? res.data;
  },

  // Staff (Users)
  getStaffUsers: async (): Promise<StaffUser[]> => {
    const res = await api.get('/users?limit=50');
    // Filter staff or return users
    const payload = res.data?.data ?? res.data;
    const users = payload?.users || payload?.data || payload || [];
    return Array.isArray(users) ? users : [];
  },

  updateUserStatus: async (userId: number, isActive: boolean) => {
    const res = await api.patch(`/users/${userId}/status`, { isActive });
    return res.data?.data ?? res.data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const res = await api.post('/users/change-password', { currentPassword, newPassword });
    return res.data?.data ?? res.data;
  },
};
