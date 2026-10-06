import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { bookingService } from '@/services/bookingService';
import type { ApiErrorResponse } from '@/types/types';
import type {
  BookingQueryParams,
  CreateBookingPayload,
  BookingDetailResponse,
  AdminQuotePayload,
  AdminAssignFleetPayload,
  AdminUpdateStatusPayload,
  GuestCancelPayload,
  GuestLookupQueryParams,
} from '@/types/booking';
import { toast } from 'sonner';

export const BOOKINGS_QUERY_KEYS = {
  all: ['bookings'] as const,
  adminList: (params?: BookingQueryParams) => ['bookings', 'admin', 'list', params] as const,
  adminDetail: (id: number) => ['bookings', 'admin', 'detail', id] as const,
  guestLookup: (params: GuestLookupQueryParams) => ['bookings', 'guest', params] as const,
  myBookings: () => ['bookings', 'my-bookings'] as const,
};

// =========================================================================
// 1. Admin Booking Hooks
// =========================================================================

/**
 * Fetch paginated admin bookings list with filter support
 */
export const useAdminBookingsQuery = (params?: BookingQueryParams) => {
  return useQuery({
    queryKey: BOOKINGS_QUERY_KEYS.adminList(params),
    queryFn: () => bookingService.getAllAdmin(params),
    placeholderData: (previousData) => previousData,
  });
};

/**
 * Fetch single booking details by ID
 */
export const useAdminBookingDetailQuery = (id: number | null) => {
  return useQuery({
    queryKey: id ? BOOKINGS_QUERY_KEYS.adminDetail(id) : ['bookings', 'admin', 'detail', 'null'],
    queryFn: () => (id ? bookingService.getByIdAdmin(id) : Promise.reject('No ID provided')),
    enabled: !!id,
  });
};

/**
 * Admin: Quote booking mutation
 */
export const useQuoteBookingMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: AdminQuotePayload }) =>
      bookingService.quoteBooking(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Quote of $${data.quotedAmount} sent for booking ${data.bookingReference}!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to submit booking quote';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

/**
 * Admin: Confirm booking mutation
 */
export const useConfirmBookingMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => bookingService.confirmBooking(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Booking ${data.bookingReference} confirmed!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to confirm booking';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

/**
 * Admin: Assign fleet & chauffeur mutation
 */
export const useAssignFleetMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: AdminAssignFleetPayload }) =>
      bookingService.assignFleet(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Fleet assignments updated for ${data.bookingReference}!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to assign vehicle or driver';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

/**
 * Admin: Update status mutation
 */
export const useUpdateBookingStatusMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: AdminUpdateStatusPayload }) =>
      bookingService.updateStatus(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Booking ${data.bookingReference} status updated to ${data.status}!`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to update booking status';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

// =========================================================================
// 2. Public & Tourist Booking Hooks
// =========================================================================

/**
 * Create a new booking inquiry mutation
 */
export const useCreateBookingMutation = (
  onSuccessCallback?: (data: BookingDetailResponse) => void,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateBookingPayload) => bookingService.createBooking(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Booking Request Submitted!`, {
        description: `Reference #${data.bookingReference}. Our concierge team is preparing your itinerary quote.`,
      });
      onSuccessCallback?.(data);
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to submit booking inquiry';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

/**
 * Guest Booking Lookup Query
 */
export const useGuestLookupQuery = (
  params: GuestLookupQueryParams,
  enabled: boolean = false,
) => {
  return useQuery({
    queryKey: BOOKINGS_QUERY_KEYS.guestLookup(params),
    queryFn: () => bookingService.lookupGuestBooking(params),
    enabled: enabled && !!params.bookingReference && !!params.customerEmail,
  });
};

/**
 * Guest Booking Cancellation Mutation
 */
export const useGuestCancelMutation = (onSuccessCallback?: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: GuestCancelPayload) => bookingService.cancelGuestBooking(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEYS.all });
      toast.success(`Booking ${data.bookingReference} has been cancelled.`);
      onSuccessCallback?.();
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const msg = error.response?.data?.message || 'Failed to cancel booking';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
    },
  });
};

/**
 * Logged-in Tourist Bookings Query
 */
export const useMyBookingsQuery = () => {
  return useQuery({
    queryKey: BOOKINGS_QUERY_KEYS.myBookings(),
    queryFn: () => bookingService.getMyBookings(),
  });
};
