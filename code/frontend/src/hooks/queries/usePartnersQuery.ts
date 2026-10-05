import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { partnerService } from '@/services/partnerService';
import type { ApiErrorResponse } from '@/types/types';
import type { PartnerQueryParams, CreatePartnerInput, UpdatePartnerInput } from '@/types/partner';

export const PARTNER_KEYS = {
  all: ['partners'] as const,
  lists: () => [...PARTNER_KEYS.all, 'list'] as const,
  list: (params?: PartnerQueryParams) => [...PARTNER_KEYS.lists(), params] as const,
  details: () => [...PARTNER_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...PARTNER_KEYS.details(), id] as const,
};

export const usePartnersQuery = (params?: PartnerQueryParams) => {
  return useQuery({
    queryKey: PARTNER_KEYS.list(params),
    queryFn: () => partnerService.getAll(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const usePartnerDetailQuery = (id?: number) => {
  return useQuery({
    queryKey: PARTNER_KEYS.detail(id || 0),
    queryFn: () => partnerService.getById(id!),
    enabled: !!id,
  });
};

export const useCreatePartnerMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePartnerInput) => partnerService.create(data),
    onSuccess: (newPartner) => {
      queryClient.invalidateQueries({ queryKey: PARTNER_KEYS.all });
      toast.success(`Partner "${newPartner.name}" registered successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to create partner';
      toast.error('Registration Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdatePartnerMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdatePartnerInput }) =>
      partnerService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: PARTNER_KEYS.all });
      toast.success(`Partner "${updated.name}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update partner';
      toast.error('Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useTogglePartnerStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      partnerService.updateStatus(id, isActive),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: PARTNER_KEYS.all });
      toast.success(`Partner status set to ${updated.isActive ? 'Active' : 'Inactive'}`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update status';
      toast.error('Status Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeletePartnerMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => partnerService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: PARTNER_KEYS.all });
      toast.success(res?.message || 'Partner removed successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete partner';
      toast.error('Deletion Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
