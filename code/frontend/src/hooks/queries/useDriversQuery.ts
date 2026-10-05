import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { driverService } from '@/services/driverService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  DriverQueryParams,
  AvailableDriverQueryParams,
  CreateDriverInput,
  UpdateDriverInput,
} from '@/types/driver';

export const DRIVER_KEYS = {
  all: ['drivers'] as const,
  lists: () => [...DRIVER_KEYS.all, 'list'] as const,
  list: (params?: DriverQueryParams) => [...DRIVER_KEYS.lists(), params] as const,
  available: (params: AvailableDriverQueryParams) =>
    [...DRIVER_KEYS.all, 'available', params] as const,
  details: () => [...DRIVER_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...DRIVER_KEYS.details(), id] as const,
};

export const useDriversQuery = (params?: DriverQueryParams) => {
  return useQuery({
    queryKey: DRIVER_KEYS.list(params),
    queryFn: () => driverService.getAll(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useAvailableDriversQuery = (
  params: AvailableDriverQueryParams,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: DRIVER_KEYS.available(params),
    queryFn: () => driverService.getAvailable(params),
    enabled: enabled && !!params.startDate,
  });
};

export const useDriverDetailQuery = (id?: number) => {
  return useQuery({
    queryKey: DRIVER_KEYS.detail(id || 0),
    queryFn: () => driverService.getById(id!),
    enabled: !!id,
  });
};

export const useCreateDriverMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateDriverInput) => driverService.create(data),
    onSuccess: (newDriver) => {
      queryClient.invalidateQueries({ queryKey: DRIVER_KEYS.all });
      toast.success(`Chauffeur "${newDriver.name}" added successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to add driver';
      toast.error('Driver Creation Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateDriverMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateDriverInput }) =>
      driverService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: DRIVER_KEYS.all });
      toast.success(`Driver "${updated.name}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update driver';
      toast.error('Driver Update Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useToggleDriverStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      driverService.updateStatus(id, isActive),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: DRIVER_KEYS.all });
      toast.success(`Driver status changed to ${updated.isActive ? 'Active' : 'Inactive'}`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update driver status';
      toast.error('Status Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeleteDriverMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => driverService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: DRIVER_KEYS.all });
      toast.success(res?.message || 'Driver removed successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete driver';
      toast.error('Delete Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
