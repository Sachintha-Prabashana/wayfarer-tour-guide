import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  VehicleType,
  CreateVehicleTypeInput,
  UpdateVehicleTypeInput,
  VehicleTypeQueryParams,
} from '@/types/vehicleType';

export const vehicleTypeService = {
  // Public Endpoints
  async getActivePublic(): Promise<VehicleType[]> {
    const response = await api.get<ApiResponse<VehicleType[]>>('/vehicle-types');
    return response.data.data;
  },

  async getPublicById(id: number | string): Promise<VehicleType> {
    const response = await api.get<ApiResponse<VehicleType>>(`/vehicle-types/${id}`);
    return response.data.data;
  },

  // Admin Endpoints
  async getAllAdmin(params?: VehicleTypeQueryParams): Promise<VehicleType[]> {
    const response = await api.get<ApiResponse<VehicleType[]>>('/vehicle-types/admin/all', {
      params,
    });
    return response.data.data;
  },

  async create(data: CreateVehicleTypeInput): Promise<VehicleType> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('capacity', String(data.capacity));
    formData.append('luggageCap', String(data.luggageCap));
    if (data.isActive !== undefined) formData.append('isActive', String(data.isActive));
    if (data.image) formData.append('image', data.image);

    const response = await api.post<ApiResponse<VehicleType>>('/vehicle-types', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async update(id: number, data: UpdateVehicleTypeInput): Promise<VehicleType> {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.capacity) formData.append('capacity', String(data.capacity));
    if (data.luggageCap) formData.append('luggageCap', String(data.luggageCap));
    if (data.isActive !== undefined) formData.append('isActive', String(data.isActive));
    if (data.image) formData.append('image', data.image);

    const response = await api.patch<ApiResponse<VehicleType>>(`/vehicle-types/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async updateStatus(id: number, isActive: boolean): Promise<VehicleType> {
    const response = await api.patch<ApiResponse<VehicleType>>(`/vehicle-types/${id}/status`, {
      isActive,
    });
    return response.data.data;
  },

  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/vehicle-types/${id}`);
    return response.data.data;
  },
};
