import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { settingsService } from '@/services/settingsService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  SystemSettingsState,
  PublicSettings,
  AgencyProfile,
  BookingPolicies,
  DispatchRules,
  UserSessionItem,
  StaffUser,
} from '@/types/settings.types';
import { toast } from 'sonner';

const getErrorMessage = (err: AxiosError<ApiErrorResponse>, fallback: string): string => {
  const message = err.response?.data?.message;
  if (Array.isArray(message)) {
    return message.join(', ');
  }
  return message || err.message || fallback;
};

export const useAllSettingsQuery = () => {
  return useQuery<SystemSettingsState>({
    queryKey: ['admin', 'settings'],
    queryFn: () => settingsService.getAllSettings(),
  });
};

export const usePublicSettingsQuery = () => {
  return useQuery<PublicSettings>({
    queryKey: ['public', 'settings'],
    queryFn: () => settingsService.getPublicSettings(),
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
};

export const useUpdateAgencyProfileMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AgencyProfile) => settingsService.updateAgencyProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
      queryClient.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Agency & Concierge Profile updated successfully.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to update agency profile.'));
    },
  });
};

export const useUpdateBookingPoliciesMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: BookingPolicies) => settingsService.updateBookingPolicies(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
      queryClient.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Booking & Financial Policies updated successfully.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to update booking policies.'));
    },
  });
};

export const useUpdateDispatchRulesMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: DispatchRules) => settingsService.updateDispatchRules(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
      queryClient.invalidateQueries({ queryKey: ['public', 'settings'] });
      toast.success('Dispatch & Automation parameters updated successfully.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to update dispatch rules.'));
    },
  });
};

export const useUserSessionsQuery = () => {
  return useQuery<UserSessionItem[]>({
    queryKey: ['auth', 'sessions'],
    queryFn: () => settingsService.getUserSessions(),
  });
};

export const useRevokeSessionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sessionId: number) => settingsService.revokeSession(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'sessions'] });
      toast.success('Device session revoked.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to revoke session.'));
    },
  });
};

export const useLogoutAllSessionsMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => settingsService.logoutAllSessions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'sessions'] });
      toast.success('All other device sessions terminated.');
    },
  });
};

export const useStaffUsersQuery = () => {
  return useQuery<StaffUser[]>({
    queryKey: ['admin', 'staff'],
    queryFn: () => settingsService.getStaffUsers(),
  });
};

export const useUpdateUserStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, isActive }: { userId: number; isActive: boolean }) =>
      settingsService.updateUserStatus(userId, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'staff'] });
      toast.success('User status updated.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to update user status.'));
    },
  });
};

export const useChangePasswordMutation = () => {
  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }) =>
      settingsService.changePassword(currentPassword, newPassword),
    onSuccess: () => {
      toast.success('Password changed successfully.');
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(getErrorMessage(err, 'Failed to change password.'));
    },
  });
};
