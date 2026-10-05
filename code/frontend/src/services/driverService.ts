import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  Driver,
  CreateDriverInput,
  UpdateDriverInput,
  DriverQueryParams,
  AvailableDriverQueryParams,
  PaginatedDrivers,
} from '@/types/driver';

export const driverService = {
  async getAll(params?: DriverQueryParams): Promise<PaginatedDrivers> {
    const response = await api.get<ApiResponse<PaginatedDrivers>>('/drivers', { params });
    return response.data.data;
  },

  async getAvailable(params: AvailableDriverQueryParams): Promise<Driver[]> {
    const response = await api.get<ApiResponse<Driver[]>>('/drivers/available', { params });
    return response.data.data;
  },

  async getById(id: number): Promise<Driver> {
    const response = await api.get<ApiResponse<Driver>>(`/drivers/${id}`);
    return response.data.data;
  },

  async create(data: CreateDriverInput): Promise<Driver> {
    const response = await api.post<ApiResponse<Driver>>('/drivers', data);
    return response.data.data;
  },

  async update(id: number, data: UpdateDriverInput): Promise<Driver> {
    const response = await api.patch<ApiResponse<Driver>>(`/drivers/${id}`, data);
    return response.data.data;
  },

  async updateStatus(id: number, isActive: boolean): Promise<Driver> {
    const response = await api.patch<ApiResponse<Driver>>(`/drivers/${id}/status`, { isActive });
    return response.data.data;
  },

  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/drivers/${id}`);
    return response.data.data;
  },
};
