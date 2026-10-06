import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { reviewService } from '@/services/reviewService';
import { TOUR_KEYS } from './useToursQuery';
import type { ApiErrorResponse } from '@/types/types';
import type { CreateReviewInput, AdminReviewQueryParams, ReviewStatus } from '@/types/review';

export const REVIEW_KEYS = {
  all: ['reviews'] as const,
  publicList: (tourId: number | string, params?: { page?: number; limit?: number; rating?: number }) =>
    [...REVIEW_KEYS.all, 'public', tourId, params] as const,
  featured: (limit?: number) => [...REVIEW_KEYS.all, 'featured', limit] as const,
  adminList: (params?: AdminReviewQueryParams) =>
    [...REVIEW_KEYS.all, 'admin-list', params] as const,
  adminCounters: () => [...REVIEW_KEYS.all, 'admin-counters'] as const,
};

// Public Hooks
export const usePublicTourReviewsQuery = (
  tourId?: number | string,
  params?: { page?: number; limit?: number; rating?: number },
) => {
  return useQuery({
    queryKey: REVIEW_KEYS.publicList(tourId || '', params),
    queryFn: () => reviewService.getPublicTourReviews(tourId!, params),
    enabled: !!tourId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useFeaturedReviewsQuery = (limit = 6) => {
  return useQuery({
    queryKey: REVIEW_KEYS.featured(limit),
    queryFn: () => reviewService.getFeaturedReviews(limit),
    staleTime: 1000 * 60 * 5,
  });
};

export const useSubmitReviewMutation = (tourId: number | string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateReviewInput) => reviewService.submitReview(data),
    onSuccess: () => {
      toast.success(
        'Thank you! Your review has been submitted and queued for verification.',
      );
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.publicList(tourId) });
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.adminCounters() });
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(err.response?.data?.message || 'Failed to submit review.');
    },
  });
};

// Admin Moderation Hooks
export const useAdminReviewsQuery = (params?: AdminReviewQueryParams) => {
  return useQuery({
    queryKey: REVIEW_KEYS.adminList(params),
    queryFn: () => reviewService.getAdminReviews(params),
    staleTime: 1000 * 30,
  });
};

export const useAdminReviewCountersQuery = () => {
  return useQuery({
    queryKey: REVIEW_KEYS.adminCounters(),
    queryFn: () => reviewService.getAdminCounters(),
    staleTime: 1000 * 30,
  });
};

export const useUpdateReviewStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: ReviewStatus }) =>
      reviewService.updateStatus(id, status),
    onSuccess: (_, variables) => {
      toast.success(`Review successfully marked as ${variables.status}.`);
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.all });
      queryClient.invalidateQueries({ queryKey: TOUR_KEYS.all });
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(err.response?.data?.message || 'Failed to update review status.');
    },
  });
};

export const useToggleFeaturedReviewMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isFeatured }: { id: number; isFeatured: boolean }) =>
      reviewService.toggleFeatured(id, isFeatured),
    onSuccess: (_, variables) => {
      toast.success(
        variables.isFeatured
          ? 'Review spotlighted for Homepage showcase!'
          : 'Review removed from Homepage showcase.',
      );
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.all });
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(err.response?.data?.message || 'Failed to update featured state.');
    },
  });
};

export const useAdminReplyMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reply }: { id: number; reply: string }) =>
      reviewService.submitAdminReply(id, reply),
    onSuccess: () => {
      toast.success('Official Tour Operator response published.');
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.all });
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(err.response?.data?.message || 'Failed to publish response.');
    },
  });
};

export const useDeleteReviewMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => reviewService.deleteReview(id),
    onSuccess: () => {
      toast.success('Review removed.');
      queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.all });
    },
    onError: (err: AxiosError<ApiErrorResponse>) => {
      toast.error(err.response?.data?.message || 'Failed to delete review.');
    },
  });
};
