import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { vehicleTypeService } from '@/services/vehicleTypeService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  VehicleTypeQueryParams,
  CreateVehicleTypeInput,
  UpdateVehicleTypeInput,
} from '@/types/vehicleType';

export const VEHICLE_TYPE_KEYS = {
  all: ['vehicleTypes'] as const,
  publicList: () => [...VEHICLE_TYPE_KEYS.all, 'public'] as const,
  publicDetail: (id: number | string) => [...VEHICLE_TYPE_KEYS.all, 'public', String(id)] as const,
  adminLists: () => [...VEHICLE_TYPE_KEYS.all, 'adminList'] as const,
  adminList: (params?: VehicleTypeQueryParams) =>
    [...VEHICLE_TYPE_KEYS.adminLists(), params] as const,
};

export const usePublicVehicleTypesQuery = () => {
  return useQuery({
    queryKey: VEHICLE_TYPE_KEYS.publicList(),
    queryFn: () => vehicleTypeService.getActivePublic(),
    staleTime: 1000 * 60 * 10,
  });
};

export const usePublicVehicleTypeByIdQuery = (id: number | string | undefined) => {
  return useQuery({
    queryKey: VEHICLE_TYPE_KEYS.publicDetail(id || ''),
    queryFn: () => vehicleTypeService.getPublicById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
};

export const useVehicleTypesQuery = usePublicVehicleTypesQuery;

export const useAdminVehicleTypesQuery = (params?: VehicleTypeQueryParams) => {
  return useQuery({
    queryKey: VEHICLE_TYPE_KEYS.adminList(params),
    queryFn: () => vehicleTypeService.getAllAdmin(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useCreateVehicleTypeMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateVehicleTypeInput) => vehicleTypeService.create(data),
    onSuccess: (newType) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_TYPE_KEYS.all });
      toast.success(`Category "${newType.name}" added successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to create vehicle type';
      toast.error('Category Creation Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateVehicleTypeMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateVehicleTypeInput }) =>
      vehicleTypeService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_TYPE_KEYS.all });
      toast.success(`Category "${updated.name}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update vehicle type';
      toast.error('Update Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useToggleVehicleTypeStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      vehicleTypeService.updateStatus(id, isActive),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_TYPE_KEYS.all });
      toast.success(`Category status changed to ${updated.isActive ? 'Active' : 'Inactive'}`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update category status';
      toast.error('Status Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeleteVehicleTypeMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => vehicleTypeService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_TYPE_KEYS.all });
      toast.success(res?.message || 'Category deleted successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete category';
      toast.error('Delete Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
