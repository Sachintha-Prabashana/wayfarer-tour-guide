import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { guideService } from '@/services/guideService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  GuideQueryParams,
  AvailableGuideQueryParams,
  CreateGuideInput,
  UpdateGuideInput,
} from '@/types/guide';
import { toast } from 'sonner';

export const GUIDES_QUERY_KEYS = {
  all: ['guides'] as const,
  list: (params?: GuideQueryParams) => ['guides', 'list', params] as const,
  public: (params?: { search?: string; language?: string; specialty?: string; page?: number; limit?: number }) =>
    ['guides', 'public', params] as const,
  available: (params: AvailableGuideQueryParams) => ['guides', 'available', params] as const,
  detail: (id: number) => ['guides', 'detail', id] as const,
};

export const usePublicGuidesQuery = (params?: {
  search?: string;
  language?: string;
  specialty?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: GUIDES_QUERY_KEYS.public(params),
    queryFn: () => guideService.getPublicGuides(params),
    placeholderData: (previousData) => previousData,
  });
};

export const useGuidesQuery = (params?: GuideQueryParams) => {
  return useQuery({
    queryKey: GUIDES_QUERY_KEYS.list(params),
    queryFn: () => guideService.getAll(params),
    placeholderData: (previousData) => previousData,
  });
};

export const useAvailableGuidesQuery = (params: AvailableGuideQueryParams, enabled = true) => {
  return useQuery({
    queryKey: GUIDES_QUERY_KEYS.available(params),
    queryFn: () => guideService.getAvailable(params),
    enabled: enabled && !!params.startDate,
  });
};

export const useGuideDetailQuery = (id: number | null) => {
  return useQuery({
    queryKey: id ? GUIDES_QUERY_KEYS.detail(id) : ['guides', 'detail', 'null'],
    queryFn: () => (id ? guideService.getById(id) : Promise.reject('No ID provided')),
    enabled: !!id,
  });
};

export const useCreateGuideMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateGuideInput) => guideService.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDES_QUERY_KEYS.all });
      toast.success(`Guide '${data.name}' registered successfully!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to register guide';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

export const useUpdateGuideMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateGuideInput }) =>
      guideService.update(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDES_QUERY_KEYS.all });
      toast.success(`Guide '${data.name}' profile updated!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update guide';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

export const useToggleGuideStatusMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      guideService.updateStatus(id, isActive),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDES_QUERY_KEYS.all });
      toast.success(`Guide '${data.name}' status updated to ${data.isActive ? 'Active' : 'Inactive'}.`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update status';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

export const useDeleteGuideMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => guideService.delete(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDES_QUERY_KEYS.all });
      toast.success(data.message || 'Guide deleted successfully');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to delete guide';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};
