import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  Guide,
  CreateGuideInput,
  UpdateGuideInput,
  GuideQueryParams,
  AvailableGuideQueryParams,
  PaginatedGuidesResponse,
} from '@/types/guide';

export const guideService = {
  /**
   * Get paginated list of guides with search, language & status filters
   */
  async getAll(params?: GuideQueryParams): Promise<PaginatedGuidesResponse> {
    const response = await api.get<ApiResponse<PaginatedGuidesResponse>>('/guides', { params });
    return response.data.data;
  },

  /**
   * Get available guides for a specific date range without scheduling conflicts
   */
  async getAvailable(params: AvailableGuideQueryParams): Promise<Guide[]> {
    const response = await api.get<ApiResponse<Guide[]>>('/guides/available', { params });
    return response.data.data;
  },

  /**
   * Get single guide details by ID
   */
  async getById(id: number): Promise<Guide> {
    const response = await api.get<ApiResponse<Guide>>(`/guides/${id}`);
    return response.data.data;
  },

  /**
   * Create a new guide profile
   */
  async create(data: CreateGuideInput): Promise<Guide> {
    const response = await api.post<ApiResponse<Guide>>('/guides', data);
    return response.data.data;
  },

  /**
   * Update guide profile details
   */
  async update(id: number, data: UpdateGuideInput): Promise<Guide> {
    const response = await api.patch<ApiResponse<Guide>>(`/guides/${id}`, data);
    return response.data.data;
  },

  /**
   * Toggle guide active/inactive status
   */
  async updateStatus(id: number, isActive: boolean): Promise<Guide> {
    const response = await api.patch<ApiResponse<Guide>>(`/guides/${id}/status`, { isActive });
    return response.data.data;
  },

  /**
   * Upload guide avatar photo to Cloudinary
   */
  async uploadAvatar(file: File): Promise<{ url: string; imageUrl: string; publicId: string }> {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await api.post<ApiResponse<{ url: string; imageUrl: string; publicId: string }>>(
      '/guides/upload-avatar',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return response.data.data;
  },

  /**
   * Delete unassigned guide
   */
  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/guides/${id}`);
    return response.data.data;
  },

  /**
   * Get public guides directory
   */
  async getPublicGuides(params?: {
    search?: string;
    language?: string;
    specialty?: string;
    page?: number;
    limit?: number;
  }): Promise<{ data: import('@/types/guide').PublicGuide[]; total: number; page: number; limit: number; totalPages: number }> {
    const response = await api.get<ApiResponse<{
      data: import('@/types/guide').PublicGuide[];
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    }>>('/guides/public', { params });
    return response.data.data;
  },
};

