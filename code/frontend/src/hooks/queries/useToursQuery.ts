import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { tourService } from '@/services/tourService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  TourQueryParams,
  CreateTourInput,
  UpdateTourInput,
  TourStatus,
} from '@/types/tour';

export const TOUR_KEYS = {
  all: ['tours'] as const,
  lists: () => [...TOUR_KEYS.all, 'list'] as const,
  list: (params?: TourQueryParams) => [...TOUR_KEYS.lists(), params] as const,
  publicLists: () => [...TOUR_KEYS.all, 'public-list'] as const,
  publicList: (params?: TourQueryParams) => [...TOUR_KEYS.publicLists(), params] as const,
  featured: (limit?: number) => [...TOUR_KEYS.all, 'featured', limit] as const,
  adminDetails: () => [...TOUR_KEYS.all, 'admin-detail'] as const,
  adminDetail: (id: number) => [...TOUR_KEYS.adminDetails(), id] as const,
  publicDetail: (slug: string) => [...TOUR_KEYS.all, 'public-detail', slug] as const,
};

export const useAdminToursQuery = (params?: TourQueryParams) => {
  return useQuery({
    queryKey: TOUR_KEYS.list(params),
    queryFn: () => tourService.getAllAdmin(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useAdminTourDetailQuery = (id?: number) => {
  return useQuery({
    queryKey: TOUR_KEYS.adminDetail(id || 0),
    queryFn: () => tourService.getByIdAdmin(id!),
    enabled: !!id,
  });
};

export const usePublicToursQuery = (params?: TourQueryParams) => {
  return useQuery({
    queryKey: TOUR_KEYS.publicList(params),
    queryFn: () => tourService.getAllPublic(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const usePublicTourDetailQuery = (slug?: string) => {
  return useQuery({
    queryKey: TOUR_KEYS.publicDetail(slug || ''),
    queryFn: () => tourService.getBySlugPublic(slug!),
    enabled: !!slug,
  });
};

export const useFeaturedToursQuery = (limit: number = 6) => {
  return useQuery({
    queryKey: TOUR_KEYS.featured(limit),
    queryFn: () => tourService.getFeaturedPublic(limit),
    staleTime: 1000 * 60 * 5,
  });
};

export const useCreateTourMutation = (onSuccessCallback?: (tourId: number) => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTourInput) => tourService.create(data),
    onSuccess: (newTour) => {
      queryClient.invalidateQueries({ queryKey: TOUR_KEYS.all });
      toast.success(`Tour "${newTour.title}" created successfully!`);
      onSuccessCallback?.(newTour.id);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to create tour';
      toast.error('Creation Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateTourMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateTourInput }) =>
      tourService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: TOUR_KEYS.all });
      toast.success(`Tour "${updated.title}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update tour';
      toast.error('Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateTourStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: TourStatus }) =>
      tourService.updateStatus(id, status),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: TOUR_KEYS.all });
      toast.success(`Tour status updated to ${updated.status}`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update tour status';
      toast.error('Status Update Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeleteTourMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => tourService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: TOUR_KEYS.all });
      toast.success(res?.message || 'Tour package deleted permanently');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete tour';
      toast.error('Deletion Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
