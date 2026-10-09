import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { guidePortalService, type GuideTripActionPayload } from '@/services/guidePortalService';
import type { ApiErrorResponse } from '@/types/types';
import type { UpdateGuideInput } from '@/types/guide';
import { toast } from 'sonner';

export const GUIDE_PORTAL_QUERY_KEYS = {
  all: ['guide-portal'] as const,
  profile: () => ['guide-portal', 'profile'] as const,
  assignments: (status?: string) => ['guide-portal', 'assignments', status] as const,
  assignmentDetail: (id: number) => ['guide-portal', 'assignment-detail', id] as const,
};

export const useGuidePortalProfileQuery = () => {
  return useQuery({
    queryKey: GUIDE_PORTAL_QUERY_KEYS.profile(),
    queryFn: () => guidePortalService.getMyProfile(),
    staleTime: 1000 * 60 * 2,
  });
};

export const useGuideAssignmentsQuery = (status?: string) => {
  return useQuery({
    queryKey: GUIDE_PORTAL_QUERY_KEYS.assignments(status),
    queryFn: () => guidePortalService.getMyAssignments(status),
    refetchInterval: 1000 * 30, // 30s polling for live field updates
  });
};

export const useGuideAssignmentDetailQuery = (id: number | null) => {
  return useQuery({
    queryKey: id ? GUIDE_PORTAL_QUERY_KEYS.assignmentDetail(id) : ['guide-portal', 'assignment-detail', 'null'],
    queryFn: () => (id ? guidePortalService.getMyAssignmentDetail(id) : Promise.reject('No ID provided')),
    enabled: !!id,
  });
};

export const useUpdateGuidePortalProfileMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateGuideInput) => guidePortalService.updateMyProfile(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDE_PORTAL_QUERY_KEYS.profile() });
      toast.success(`Profile updated successfully, ${data.name}!`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update profile';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

export const useGuideTripActionMutation = (bookingId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: GuideTripActionPayload) =>
      guidePortalService.handleTripAction(bookingId, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: GUIDE_PORTAL_QUERY_KEYS.all });
      toast.success(`Tour status updated to '${data.status}'!`);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to perform trip action';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};
