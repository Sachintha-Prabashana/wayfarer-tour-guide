import { api } from './apiClient';
import type { ApiResponse } from '@/types/types';
import type {
  AdminTourDetail,
  CreateTourInput,
  UpdateTourInput,
  TourQueryParams,
  PaginatedTours,
  TourStatus,
  TourPackage,
  TourSummary,
} from '@/types/tour';

function buildTourFormData(data: CreateTourInput | UpdateTourInput): FormData {
  const formData = new FormData();

  if (data.title !== undefined) formData.append('title', data.title);
  if (data.slug !== undefined) formData.append('slug', data.slug);
  if (data.tourType !== undefined) formData.append('tourType', data.tourType);
  if (data.description !== undefined) formData.append('description', data.description);
  if (data.durationDays !== undefined) formData.append('durationDays', String(data.durationDays));
  if (data.durationNights !== undefined) formData.append('durationNights', String(data.durationNights));
  if (data.basePrice !== undefined && data.basePrice !== null) {
    formData.append('basePrice', String(data.basePrice));
  }
  if (data.status !== undefined) formData.append('status', data.status);
  if (data.isFeatured !== undefined) formData.append('isFeatured', String(data.isFeatured));

  // Handling destinationId null / reset correctly
  if (data.destinationId !== undefined) {
    formData.append('destinationId', data.destinationId ? String(data.destinationId) : '');
  }

  // Destination IDs array serialization
  if (data.destinationIds !== undefined) {
    formData.append('destinationIds', JSON.stringify(data.destinationIds));
  }

  // JSON Arrays
  if (data.itinerary !== undefined) {
    formData.append('itinerary', JSON.stringify(data.itinerary));
  }
  if (data.inclusions !== undefined) {
    formData.append('inclusions', JSON.stringify(data.inclusions));
  }
  if (data.exclusions !== undefined) {
    formData.append('exclusions', JSON.stringify(data.exclusions));
  }
  if (data.images !== undefined) {
    formData.append('images', JSON.stringify(data.images));
  }

  // File Upload Attachments
  if (data.coverImage) {
    formData.append('coverImage', data.coverImage);
  }
  if (data.galleryImages && data.galleryImages.length > 0) {
    data.galleryImages.slice(0, 5).forEach((file) => {
      formData.append('galleryImages', file);
    });
  }

  return formData;
}

export const tourService = {
  // Admin Endpoints
  async getAllAdmin(params?: TourQueryParams): Promise<PaginatedTours> {
    const response = await api.get<ApiResponse<PaginatedTours>>('/tours/admin/all', { params });
    return response.data.data;
  },

  async getByIdAdmin(id: number): Promise<AdminTourDetail> {
    const response = await api.get<ApiResponse<AdminTourDetail>>(`/tours/admin/${id}`);
    return response.data.data;
  },

  async create(data: CreateTourInput): Promise<AdminTourDetail> {
    const formData = buildTourFormData(data);
    const response = await api.post<ApiResponse<AdminTourDetail>>('/tours', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async update(id: number, data: UpdateTourInput): Promise<AdminTourDetail> {
    const formData = buildTourFormData(data);
    const response = await api.patch<ApiResponse<AdminTourDetail>>(`/tours/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },

  async updateStatus(id: number, status: TourStatus): Promise<AdminTourDetail> {
    const response = await api.patch<ApiResponse<AdminTourDetail>>(`/tours/${id}/publish`, { status });
    return response.data.data;
  },

  async delete(id: number): Promise<{ message: string }> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/tours/${id}`);
    return response.data.data;
  },

  // Public Tourist Endpoints
  async getAllPublic(params?: TourQueryParams): Promise<PaginatedTours> {
    const response = await api.get<ApiResponse<PaginatedTours>>('/tours', { params });
    return response.data.data;
  },

  async getFeaturedPublic(limit: number = 6): Promise<TourSummary[]> {
    const response = await api.get<ApiResponse<TourSummary[]>>('/tours/featured', {
      params: { limit },
    });
    return response.data.data;
  },

  async getBySlugPublic(slugOrId: string): Promise<TourPackage> {
    const response = await api.get<ApiResponse<TourPackage>>(`/tours/${slugOrId}`);
    const tour = response.data.data;
    return {
      ...tour,
      galleryImages:
        tour.images && tour.images.length > 0
          ? tour.images
          : tour.imageUrl
            ? [tour.imageUrl]
            : tour.galleryImages || [],
      image: tour.imageUrl || tour.image || '',
      priceUSD: tour.basePrice ? Number(tour.basePrice) : tour.priceUSD || 0,
      basePrice: tour.basePrice ? Number(tour.basePrice) : tour.priceUSD || 0,
      overview: tour.overview || tour.description || '',
      included: tour.included || tour.inclusions || [],
      excluded: tour.excluded || tour.exclusions || [],
      categoryLabel:
        tour.categoryLabel ||
        (tour.tourType ? `${tour.tourType} Tour` : 'Signature Journey'),
    };
  },
};
