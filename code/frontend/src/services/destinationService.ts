import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  Destination,
  DestinationDetail,
  DestinationQueryParams,
  PaginatedDestinationsResponse,
  CreateDestinationInput,
  UpdateDestinationInput,
  UploadImageResponse,
} from '@/types/destination';

export const destinationService = {
  /**
   * Fetch paginated list of destinations (GET /destinations)
   */
  async getAll(params?: DestinationQueryParams): Promise<PaginatedDestinationsResponse> {
    const cleanParams: Record<string, unknown> = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search?.trim()) cleanParams.search = params.search.trim();
    if (params?.region && params.region !== 'all') cleanParams.region = params.region;
    if (typeof params?.isFeatured === 'boolean') cleanParams.isFeatured = params.isFeatured;

    const response = await api.get<ApiResponse<PaginatedDestinationsResponse>>('/destinations', {
      params: cleanParams,
    });
    return response.data.data;
  },

  /**
   * Fetch featured destinations (GET /destinations/featured)
   */
  async getFeatured(limit: number = 6): Promise<Destination[]> {
    const response = await api.get<ApiResponse<Destination[]>>('/destinations/featured', {
      params: { limit },
    });
    return response.data.data;
  },

  /**
   * Fetch destination by slug with linked tours (GET /destinations/:slug)
   */
  async getBySlug(slug: string): Promise<DestinationDetail> {
    const response = await api.get<ApiResponse<DestinationDetail>>(`/destinations/${slug}`);
    return response.data.data;
  },

  /**
   * Upload hero photo to Cloudinary via backend (POST /destinations/upload-image)
   */
  async uploadImage(file: File): Promise<UploadImageResponse> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await api.post<ApiResponse<UploadImageResponse>>(
      '/destinations/upload-image',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    );
    return response.data.data;
  },

  /**
   * Create destination (POST /destinations) - Admin only
   */
  async create(data: CreateDestinationInput): Promise<Destination> {
    const response = await api.post<ApiResponse<Destination>>('/destinations', data);
    return response.data.data;
  },

  /**
   * Update destination (PATCH /destinations/:id) - Admin only
   */
  async update(id: number, data: UpdateDestinationInput): Promise<Destination> {
    const response = await api.patch<ApiResponse<Destination>>(`/destinations/${id}`, data);
    return response.data.data;
  },

  /**
   * Delete destination (DELETE /destinations/:id) - Admin only
   */
  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/destinations/${id}`);
    return response.data.data;
  },
};
