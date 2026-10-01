import type { TourPackage } from '@/types/tour';
import { TOURS_DATA } from '@/data/toursData';

const TOURS_STORAGE_KEY = 'wayfarer_admin_tours_data_v1';
const EVENT_TOURS_UPDATED = 'wayfarer_tours_updated';

class TourService {
  /**
   * Retrieve all tours from localStorage or initialize with seed catalog
   */
  getAllTours(includeDrafts: boolean = true): TourPackage[] {
    try {
      const stored = localStorage.getItem(TOURS_STORAGE_KEY);
      if (stored) {
        const parsed: TourPackage[] = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (includeDrafts) {
            return parsed;
          }
          return parsed.filter((t) => t.isPublished !== false);
        }
      }
    } catch (err) {
      console.warn('Failed to parse tours from localStorage, falling back to seed data', err);
    }

    // Seed default tours data with isPublished flag and durationNights
    const initialTours: TourPackage[] = TOURS_DATA.map((t) => ({
      ...t,
      isPublished: t.isPublished ?? true,
      durationNights: t.durationNights ?? (t.durationDays > 1 ? t.durationDays - 1 : 1),
      createdAt: t.createdAt ?? '2026-01-01T00:00:00.000Z',
      updatedAt: t.updatedAt ?? '2026-01-01T00:00:00.000Z',
    }));

    this.saveTours(initialTours);

    if (includeDrafts) {
      return initialTours;
    }
    return initialTours.filter((t) => t.isPublished !== false);
  }

  /**
   * Persist tour list to localStorage and dispatch event for reactive subscriptions
   */
  private saveTours(tours: TourPackage[]): void {
    try {
      localStorage.setItem(TOURS_STORAGE_KEY, JSON.stringify(tours));
      window.dispatchEvent(new CustomEvent(EVENT_TOURS_UPDATED));
    } catch (e) {
      console.error('Failed to save tours to localStorage', e);
    }
  }

  /**
   * Find single tour by ID or alias
   */
  getTourById(id: string): TourPackage | undefined {
    if (!id) return undefined;
    const all = this.getAllTours(true);
    const cleaned = id.trim().toLowerCase();
    return all.find(
      (t) =>
        t.id.toLowerCase() === cleaned ||
        (t.aliasIds && t.aliasIds.some((alias) => alias.toLowerCase() === cleaned)),
    );
  }

  /**
   * Create and persist a new Tour package
   */
  createTour(data: Omit<TourPackage, 'id'> & { id?: string }): TourPackage {
    const all = this.getAllTours(true);
    const newId =
      data.id && data.id.trim()
        ? data.id
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
        : `tour-${Date.now()}-${data.title
            .slice(0, 10)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')}`;

    const newTour: TourPackage = {
      ...data,
      id: newId,
      aliasIds: data.aliasIds || [],
      isPublished: data.isPublished ?? true,
      durationNights: data.durationNights ?? (data.durationDays > 1 ? data.durationDays - 1 : 1),
      rating: data.rating ?? 5.0,
      reviewsCount: data.reviewsCount ?? 0,
      featured: data.featured ?? false,
      galleryImages: data.galleryImages || [data.image],
      itinerary: data.itinerary || [],
      highlights: data.highlights || [],
      included: data.included || [],
      excluded: data.excluded || [],
      destinations: data.destinations || [],
      supportedVehicles: data.supportedVehicles || ['Sedan', 'SUV', 'Van'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedList = [newTour, ...all];
    this.saveTours(updatedList);
    return newTour;
  }

  /**
   * Update an existing Tour package
   */
  updateTour(id: string, partial: Partial<TourPackage>): TourPackage | null {
    const all = this.getAllTours(true);
    const index = all.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const existing = all[index];
    const updatedTour: TourPackage = {
      ...existing,
      ...partial,
      id: existing.id, // Immutable ID
      durationNights:
        partial.durationNights !== undefined
          ? partial.durationNights
          : partial.durationDays !== undefined
            ? partial.durationDays > 1
              ? partial.durationDays - 1
              : 1
            : existing.durationNights,
      updatedAt: new Date().toISOString(),
    };

    all[index] = updatedTour;
    this.saveTours(all);
    return updatedTour;
  }

  /**
   * Delete a tour package
   */
  deleteTour(id: string): boolean {
    const all = this.getAllTours(true);
    const filtered = all.filter((t) => t.id !== id);
    if (filtered.length === all.length) return false;
    this.saveTours(filtered);
    return true;
  }

  /**
   * Toggle publish / draft status of a tour
   */
  togglePublishStatus(id: string): TourPackage | null {
    const all = this.getAllTours(true);
    const index = all.findIndex((t) => t.id === id);
    if (index === -1) return null;

    all[index] = {
      ...all[index],
      isPublished: !all[index].isPublished,
      updatedAt: new Date().toISOString(),
    };

    this.saveTours(all);
    return all[index];
  }

  /**
   * Toggle featured status of a tour
   */
  toggleFeaturedStatus(id: string): TourPackage | null {
    const all = this.getAllTours(true);
    const index = all.findIndex((t) => t.id === id);
    if (index === -1) return null;

    all[index] = {
      ...all[index],
      featured: !all[index].featured,
      updatedAt: new Date().toISOString(),
    };

    this.saveTours(all);
    return all[index];
  }

  /**
   * Duplicate / Clone an existing tour package
   */
  duplicateTour(id: string): TourPackage | null {
    const tour = this.getTourById(id);
    if (!tour) return null;

    const duplicatedData: Omit<TourPackage, 'id'> = {
      ...tour,
      title: `${tour.title} (Copy)`,
      isPublished: false, // Default duplicates to draft
      aliasIds: [],
      reviewsCount: 0,
      rating: 5.0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return this.createTour(duplicatedData);
  }

  /**
   * Reset tour data back to seed state
   */
  resetToDefault(): void {
    const initialTours: TourPackage[] = TOURS_DATA.map((t) => ({
      ...t,
      isPublished: true,
      durationNights: t.durationNights ?? (t.durationDays > 1 ? t.durationDays - 1 : 1),
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }));
    this.saveTours(initialTours);
  }

  /**
   * Reactive subscription for state updates
   */
  subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(EVENT_TOURS_UPDATED, handler);
    return () => window.removeEventListener(EVENT_TOURS_UPDATED, handler);
  }
}

export const tourService = new TourService();
