import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { destinationService } from '@/services/destinationService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  DestinationQueryParams,
  CreateDestinationInput,
  UpdateDestinationInput,
} from '@/types/destination';

export const DESTINATION_KEYS = {
  all: ['destinations'] as const,
  lists: () => [...DESTINATION_KEYS.all, 'list'] as const,
  list: (params?: DestinationQueryParams) => [...DESTINATION_KEYS.lists(), params] as const,
  featured: (limit?: number) => [...DESTINATION_KEYS.all, 'featured', limit] as const,
  detail: (slug: string) => [...DESTINATION_KEYS.all, 'detail', slug] as const,
};

export const useDestinationsQuery = (params?: DestinationQueryParams) => {
  return useQuery({
    queryKey: DESTINATION_KEYS.list(params),
    queryFn: () => destinationService.getAll(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useDestinationDetailQuery = (slug?: string) => {
  return useQuery({
    queryKey: DESTINATION_KEYS.detail(slug || ''),
    queryFn: () => destinationService.getBySlug(slug!),
    enabled: !!slug,
  });
};

export const useCreateDestinationMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDestinationInput) => destinationService.create(data),
    onSuccess: (newDestination) => {
      queryClient.invalidateQueries({ queryKey: DESTINATION_KEYS.all });
      toast.success(`Destination "${newDestination.name}" created successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to create destination';
      toast.error('Create Destination Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useUpdateDestinationMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateDestinationInput }) =>
      destinationService.update(id, data),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: DESTINATION_KEYS.all });
      toast.success(`Destination "${updated.name}" updated successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update destination';
      toast.error('Update Destination Error', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useDeleteDestinationMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => destinationService.delete(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: DESTINATION_KEYS.all });
      toast.success(res?.message || 'Destination deleted successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete destination';
      toast.error('Delete Blocked', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
