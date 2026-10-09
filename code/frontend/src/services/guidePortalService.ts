import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  GuidePortalProfile,
  GuideAssignment,
  UpdateGuideInput,
} from '@/types/guide';

export interface GuideTripActionPayload {
  status?: string;
  note?: string;
  actionType?: 'ACKNOWLEDGE' | 'START_TRIP' | 'COMPLETE_TRIP' | 'ADD_NOTE';
}

export const guidePortalService = {
  /**
   * Get logged-in guide profile & stats
   */
  async getMyProfile(): Promise<GuidePortalProfile> {
    const response = await api.get<ApiResponse<GuidePortalProfile>>('/guides/portal/me');
    return response.data.data;
  },

  /**
   * Update logged-in guide profile
   */
  async updateMyProfile(data: UpdateGuideInput): Promise<GuidePortalProfile> {
    const response = await api.patch<ApiResponse<GuidePortalProfile>>('/guides/portal/me', data);
    return response.data.data;
  },

  /**
   * Get assigned bookings for logged-in guide
   */
  async getMyAssignments(status?: string): Promise<GuideAssignment[]> {
    const response = await api.get<ApiResponse<GuideAssignment[]>>('/guides/portal/assignments', {
      params: { status },
    });
    return response.data.data;
  },

  /**
   * Get assignment details by booking ID
   */
  async getMyAssignmentDetail(bookingId: number): Promise<GuideAssignment> {
    const response = await api.get<ApiResponse<GuideAssignment>>(
      `/guides/portal/assignments/${bookingId}`
    );
    return response.data.data;
  },

  /**
   * Perform action on assigned booking (acknowledge, start, complete, add note)
   */
  async handleTripAction(
    bookingId: number,
    payload: GuideTripActionPayload
  ): Promise<GuideAssignment> {
    const response = await api.post<ApiResponse<GuideAssignment>>(
      `/guides/portal/assignments/${bookingId}/action`,
      payload
    );
    return response.data.data;
  },
};
