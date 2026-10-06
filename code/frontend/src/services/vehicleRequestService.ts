import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  VehicleRequestAdminResponse,
  VehicleRequestPublicDetail,
  CreateVehicleRequestInput,
  RespondVehicleRequestInput,
} from '@/types/vehicleRequest';

export const vehicleRequestService = {
  // Admin Operations
  async createRequest(data: CreateVehicleRequestInput): Promise<VehicleRequestAdminResponse> {
    const response = await api.post<ApiResponse<VehicleRequestAdminResponse>>(
      '/vehicle-requests',
      data,
    );
    return response.data.data;
  },

  async getRequestsByBooking(bookingId: number): Promise<VehicleRequestAdminResponse[]> {
    const response = await api.get<ApiResponse<VehicleRequestAdminResponse[]>>(
      `/vehicle-requests/booking/${bookingId}`,
    );
    return response.data.data;
  },

  async cancelRequest(id: number): Promise<VehicleRequestAdminResponse> {
    const response = await api.delete<ApiResponse<VehicleRequestAdminResponse>>(
      `/vehicle-requests/${id}`,
    );
    return response.data.data;
  },

  // Public WhatsApp Token Verification & Response
  async verifyToken(token: string): Promise<VehicleRequestPublicDetail> {
    const response = await api.get<ApiResponse<VehicleRequestPublicDetail>>(
      `/vehicle-requests/verify/${token}`,
    );
    return response.data.data;
  },

  async respondToRequest(
    token: string,
    data: RespondVehicleRequestInput,
  ): Promise<{ message: string; request: VehicleRequestPublicDetail }> {
    const response = await api.patch<
      ApiResponse<{ message: string; request: VehicleRequestPublicDetail }>
    >(`/vehicle-requests/respond/${token}`, data);
    return response.data.data;
  },
};
