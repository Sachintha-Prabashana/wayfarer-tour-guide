import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { vehicleRequestService } from '@/services/vehicleRequestService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  CreateVehicleRequestInput,
  RespondVehicleRequestInput,
} from '@/types/vehicleRequest';

export const VEHICLE_REQUEST_KEYS = {
  all: ['vehicleRequests'] as const,
  booking: (bookingId: number) => [...VEHICLE_REQUEST_KEYS.all, 'booking', bookingId] as const,
  token: (token: string) => [...VEHICLE_REQUEST_KEYS.all, 'token', token] as const,
};

export const useVehicleRequestsByBookingQuery = (bookingId?: number) => {
  return useQuery({
    queryKey: VEHICLE_REQUEST_KEYS.booking(bookingId || 0),
    queryFn: () => vehicleRequestService.getRequestsByBooking(bookingId!),
    enabled: !!bookingId,
  });
};

export const useVerifyVehicleRequestTokenQuery = (token?: string) => {
  return useQuery({
    queryKey: VEHICLE_REQUEST_KEYS.token(token || ''),
    queryFn: () => vehicleRequestService.verifyToken(token!),
    enabled: !!token,
    retry: false,
  });
};

export const useCreateVehicleRequestMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateVehicleRequestInput) => vehicleRequestService.createRequest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_REQUEST_KEYS.all });
      toast.success('WhatsApp Dispatch Request Created!');
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to create vehicle request';
      toast.error('Dispatch Request Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useCancelVehicleRequestMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => vehicleRequestService.cancelRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_REQUEST_KEYS.all });
      toast.success('Vehicle request cancelled');
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to cancel request';
      toast.error('Cancel Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};

export const useRespondVehicleRequestMutation = (token: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: RespondVehicleRequestInput) =>
      vehicleRequestService.respondToRequest(token, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: VEHICLE_REQUEST_KEYS.token(token) });
      toast.success(data.message || 'Response submitted successfully');
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to submit decision';
      toast.error('Submission Failed', {
        description: Array.isArray(msg) ? msg.join(', ') : msg,
      });
    },
  });
};
