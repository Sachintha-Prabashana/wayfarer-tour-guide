import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { vehicleService } from '@/services/vehicleService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  VehicleQueryParams,
  AvailableVehicleQueryParams,
  CreateVehicleInput,
  UpdateVehicleInput,
} from '@/types/vehicle';

export const VEHICLE_KEYS = {
  all: ['vehicles'] as const,
  lists: () => [...VEHICLE_KEYS.all, 'list'] as const,
  list: (params?: VehicleQueryParams) => [...VEHICLE_KEYS.lists(), params] as const,
  available: (params: AvailableVehicleQueryParams) =>
    [...VEHICLE_KEYS.all, 'available', params] as const,
  details: () => [...VEHICLE_KEYS.all, 'detail'] as const,
  detail: (id: number) => [...VEHICLE_KEYS.details(), id] as const,
};

export const useVehiclesQuery = (params?: VehicleQueryParams) => {
  return useQuery({
    queryKey: VEHICLE_KEYS.list(params),
    queryFn: () => vehicleService.getAll(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useAvailableVehiclesQuery = (
  params: AvailableVehicleQueryParams,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: VEHICLE_KEYS.available(params),
    queryFn: () => vehicleService.getAvailable(params),
    enabled: enabled && !!params.startDate,
  });
};

export const useVehicleDetailQuery = (id?: number) => {
  return useQuery({
    queryKey: VEHICLE_KEYS.detail(id || 0),
    queryFn: () => vehicleService.getById(id!),
    enabled: !!id,
  });
};

export const useCreateVehicleMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateVehicleInput) => vehicleService.create(data),
    onSuccess: (newVehicle) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_KEYS.all });
      toast.success(`Vehicle "${newVehicle.modelName}" (${newVehicle.licensePlate}) added!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to add vehicle';
      toast.error('Vehicle Creation Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateVehicleMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateVehicleInput }) =>
      vehicleService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_KEYS.all });
      toast.success(`Vehicle "${updated.modelName}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update vehicle';
      toast.error('Vehicle Update Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useToggleVehicleStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      vehicleService.updateStatus(id, isActive),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_KEYS.all });
      toast.success(`Vehicle status changed to ${updated.isActive ? 'Active' : 'Inactive'}`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update vehicle status';
      toast.error('Status Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeleteVehicleMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => vehicleService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_KEYS.all });
      toast.success(res?.message || 'Vehicle deleted successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete vehicle';
      toast.error('Delete Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
