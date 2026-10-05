import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  Partner,
  CreatePartnerInput,
  UpdatePartnerInput,
  PartnerQueryParams,
  PaginatedPartners,
} from '@/types/partner';

export const partnerService = {
  async getAll(params?: PartnerQueryParams): Promise<PaginatedPartners> {
    const response = await api.get<ApiResponse<PaginatedPartners>>('/partners', { params });
    return response.data.data;
  },

  async getById(id: number): Promise<Partner> {
    const response = await api.get<ApiResponse<Partner>>(`/partners/${id}`);
    return response.data.data;
  },

  async create(data: CreatePartnerInput): Promise<Partner> {
    const response = await api.post<ApiResponse<Partner>>('/partners', data);
    return response.data.data;
  },

  async update(id: number, data: UpdatePartnerInput): Promise<Partner> {
    const response = await api.patch<ApiResponse<Partner>>(`/partners/${id}`, data);
    return response.data.data;
  },

  async updateStatus(id: number, isActive: boolean): Promise<Partner> {
    const response = await api.patch<ApiResponse<Partner>>(`/partners/${id}/status`, { isActive });
    return response.data.data;
  },

  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/partners/${id}`);
    return response.data.data;
  },
};
