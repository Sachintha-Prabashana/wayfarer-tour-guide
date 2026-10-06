import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  CreateBookingPayload,
  BookingResponse,
  BookingDetailResponse,
  PaginatedBookingsResponse,
  BookingQueryParams,
  GuestLookupQueryParams,
  GuestCancelPayload,
  AdminQuotePayload,
  AdminAssignFleetPayload,
  AdminUpdateStatusPayload,
} from '@/types/booking';

export const bookingService = {
  // =========================================================================
  // 1. Public & Tourist Endpoints
  // =========================================================================

  /**
   * Create a new booking inquiry (Guest or Authenticated User)
   */
  createBooking: async (payload: CreateBookingPayload): Promise<BookingDetailResponse> => {
    const response = await api.post<ApiResponse<BookingDetailResponse>>('/bookings', payload);
    return response.data.data;
  },

  /**
   * Guest lookup of booking by Reference & Email
   */
  lookupGuestBooking: async (params: GuestLookupQueryParams): Promise<BookingDetailResponse> => {
    const response = await api.get<ApiResponse<BookingDetailResponse>>('/bookings/lookup', {
      params,
    });
    return response.data.data;
  },

  /**
   * Cancel booking as a Guest
   */
  cancelGuestBooking: async (payload: GuestCancelPayload): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>('/bookings/guest-cancel', payload);
    return response.data.data;
  },

  /**
   * Get all bookings for authenticated tourist
   */
  getMyBookings: async (): Promise<BookingResponse[]> => {
    const response = await api.get<ApiResponse<BookingResponse[]>>('/bookings/my-bookings');
    return response.data.data;
  },

  /**
   * Cancel booking as an authenticated tourist
   */
  cancelByTourist: async (id: number): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>(`/bookings/${id}/cancel`);
    return response.data.data;
  },

  // =========================================================================
  // 2. Admin Operations Endpoints
  // =========================================================================

  /**
   * Admin: Get paginated bookings list with search and filters
   */
  getAllAdmin: async (params?: BookingQueryParams): Promise<PaginatedBookingsResponse> => {
    const response = await api.get<ApiResponse<PaginatedBookingsResponse>>('/bookings/admin/all', {
      params,
    });
    return response.data.data;
  },

  /**
   * Admin: Get single booking details by ID
   */
  getByIdAdmin: async (id: number): Promise<BookingDetailResponse> => {
    const response = await api.get<ApiResponse<BookingDetailResponse>>(`/bookings/admin/${id}`);
    return response.data.data;
  },

  /**
   * Admin: Submit official quote price and notes
   */
  quoteBooking: async (id: number, payload: AdminQuotePayload): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>(`/bookings/admin/${id}/quote`, payload);
    return response.data.data;
  },

  /**
   * Admin: Confirm booking
   */
  confirmBooking: async (id: number): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>(`/bookings/admin/${id}/confirm`);
    return response.data.data;
  },

  /**
   * Admin: Assign vehicle and driver to booking
   */
  assignFleet: async (
    id: number,
    payload: AdminAssignFleetPayload,
  ): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>(
      `/bookings/admin/${id}/assign-fleet`,
      payload,
    );
    return response.data.data;
  },

  /**
   * Admin: Update booking status
   */
  updateStatus: async (
    id: number,
    payload: AdminUpdateStatusPayload,
  ): Promise<BookingDetailResponse> => {
    const response = await api.patch<ApiResponse<BookingDetailResponse>>(
      `/bookings/admin/${id}/status`,
      payload,
    );
    return response.data.data;
  },
};
