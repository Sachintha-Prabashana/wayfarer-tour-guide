import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  Vehicle,
  CreateVehicleInput,
  UpdateVehicleInput,
  VehicleQueryParams,
  AvailableVehicleQueryParams,
  PaginatedVehicles,
} from '@/types/vehicle';

export const vehicleService = {
  async getAll(params?: VehicleQueryParams): Promise<PaginatedVehicles> {
    const response = await api.get<ApiResponse<PaginatedVehicles>>('/vehicles', { params });
    return response.data.data;
  },

  async getAvailable(params: AvailableVehicleQueryParams): Promise<Vehicle[]> {
    const response = await api.get<ApiResponse<Vehicle[]>>('/vehicles/available', { params });
    return response.data.data;
  },

  async getById(id: number): Promise<Vehicle> {
    const response = await api.get<ApiResponse<Vehicle>>(`/vehicles/${id}`);
    return response.data.data;
  },

  async create(data: CreateVehicleInput): Promise<Vehicle> {
    const formData = new FormData();
    formData.append('vehicleTypeId', String(data.vehicleTypeId));
    if (data.partnerId) formData.append('partnerId', String(data.partnerId));
    formData.append('source', data.source);
    formData.append('modelName', data.modelName);
    formData.append('licensePlate', data.licensePlate);
    formData.append('capacity', String(data.capacity));
    if (data.isActive !== undefined) formData.append('isActive', String(data.isActive));

    if (data.images && data.images.length > 0) {
      data.images.forEach((file) => formData.append('images', file));
    }

    const response = await api.post<ApiResponse<Vehicle>>('/vehicles', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async update(id: number, data: UpdateVehicleInput): Promise<Vehicle> {
    const formData = new FormData();
    if (data.vehicleTypeId) formData.append('vehicleTypeId', String(data.vehicleTypeId));
    if (data.partnerId !== undefined) {
      formData.append('partnerId', data.partnerId ? String(data.partnerId) : '');
    }
    if (data.source) formData.append('source', data.source);
    if (data.modelName) formData.append('modelName', data.modelName);
    if (data.licensePlate) formData.append('licensePlate', data.licensePlate);
    if (data.capacity) formData.append('capacity', String(data.capacity));
    if (data.isActive !== undefined) formData.append('isActive', String(data.isActive));

    if (data.images && data.images.length > 0) {
      data.images.forEach((file) => formData.append('images', file));
    }

    const response = await api.patch<ApiResponse<Vehicle>>(`/vehicles/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async updateStatus(id: number, isActive: boolean): Promise<Vehicle> {
    const response = await api.patch<ApiResponse<Vehicle>>(`/vehicles/${id}/status`, { isActive });
    return response.data.data;
  },

  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/vehicles/${id}`);
    return response.data.data;
  },
};
