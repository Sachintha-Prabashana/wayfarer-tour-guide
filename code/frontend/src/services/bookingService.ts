import type {
  BookingItem,
  BookingStatus,
  AssignedVehicle,
  ChauffeurDriver,
  BookingActivityLog,
} from '@/types/booking';
import { INITIAL_MOCK_BOOKINGS } from '@/data/mockBookingsData';

const BOOKINGS_STORAGE_KEY = 'wayfarer_admin_bookings_data_v1';
const EVENT_BOOKINGS_UPDATED = 'wayfarer_bookings_updated';

class BookingService {
  /**
   * Retrieve all bookings from localStorage or initialize with seed data
   */
  getAllBookings(): BookingItem[] {
    try {
      const stored = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // Storage unavailable or parsing error
    }
    // Seed initial dataset
    this.saveBookings(INITIAL_MOCK_BOOKINGS);
    return INITIAL_MOCK_BOOKINGS;
  }

  /**
   * Save array of bookings and notify listeners
   */
  private saveBookings(items: BookingItem[]): void {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(items));
      window.dispatchEvent(new CustomEvent(EVENT_BOOKINGS_UPDATED));
    } catch (e) {
      console.error('Failed to save bookings to localStorage', e);
    }
  }

  /**
   * Get single booking by ID
   */
  getBookingById(id: string): BookingItem | undefined {
    const all = this.getAllBookings();
    return all.find((b) => b.id === id || b.referenceId === id);
  }

  /**
   * Update workflow status of a booking
   */
  updateBookingStatus(
    id: string,
    newStatus: BookingStatus,
    performedBy: string = 'Admin Operations',
    note?: string,
  ): BookingItem | null {
    const all = this.getAllBookings();
    const index = all.findIndex((b) => b.id === id);
    if (index === -1) return null;

    const oldStatus = all[index].status;
    const newLog: BookingActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: `Status changed from "${this.formatStatusName(oldStatus)}" to "${this.formatStatusName(newStatus)}"`,
      performedBy,
      note,
    };

    const updatedItem: BookingItem = {
      ...all[index],
      status: newStatus,
      activityLogs: [newLog, ...(all[index].activityLogs || [])],
    };

    all[index] = updatedItem;
    this.saveBookings(all);
    return updatedItem;
  }

  /**
   * Assign Vehicle & Chauffeur Driver
   */
  assignVehicleAndDriver(
    id: string,
    vehicle?: AssignedVehicle | null,
    driver?: ChauffeurDriver | null,
    performedBy: string = 'Fleet & Logistics Concierge',
  ): BookingItem | null {
    const all = this.getAllBookings();
    const index = all.findIndex((b) => b.id === id);
    if (index === -1) return null;

    const booking = all[index];
    let autoStatus: BookingStatus = booking.status;

    if (
      driver &&
      vehicle &&
      (booking.status === 'new' ||
        booking.status === 'contacted' ||
        booking.status === 'quoted' ||
        booking.status === 'confirmed')
    ) {
      autoStatus = 'driver_assigned';
    } else if (
      vehicle &&
      !driver &&
      (booking.status === 'new' ||
        booking.status === 'contacted' ||
        booking.status === 'quoted' ||
        booking.status === 'confirmed')
    ) {
      autoStatus = 'vehicle_assigned';
    }

    const logMessage = `Assignments updated: Vehicle [${vehicle ? vehicle.name : 'None'}], Chauffeur [${driver ? driver.name : 'None'}]`;

    const newLog: BookingActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: logMessage,
      performedBy,
    };

    const updatedItem: BookingItem = {
      ...booking,
      assignedVehicle: vehicle !== undefined ? vehicle : booking.assignedVehicle,
      assignedDriver: driver !== undefined ? driver : booking.assignedDriver,
      status: autoStatus,
      activityLogs: [newLog, ...(booking.activityLogs || [])],
    };

    all[index] = updatedItem;
    this.saveBookings(all);
    return updatedItem;
  }

  /**
   * Add a custom note / log entry
   */
  addActivityNote(id: string, note: string, performedBy: string = 'Admin'): BookingItem | null {
    const all = this.getAllBookings();
    const index = all.findIndex((b) => b.id === id);
    if (index === -1) return null;

    const newLog: BookingActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'Internal Note Added',
      performedBy,
      note,
    };

    all[index].activityLogs = [newLog, ...(all[index].activityLogs || [])];
    this.saveBookings(all);
    return all[index];
  }

  /**
   * Delete or archive a booking
   */
  deleteBooking(id: string): boolean {
    const all = this.getAllBookings();
    const filtered = all.filter((b) => b.id !== id);
    if (filtered.length === all.length) return false;
    this.saveBookings(filtered);
    return true;
  }

  /**
   * Reset to mock data
   */
  resetToDefault(): void {
    this.saveBookings(INITIAL_MOCK_BOOKINGS);
  }

  /**
   * Subscribe to booking changes
   */
  subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(EVENT_BOOKINGS_UPDATED, handler);
    return () => window.removeEventListener(EVENT_BOOKINGS_UPDATED, handler);
  }

  /**
   * Helper to format status text nicely
   */
  formatStatusName(status: BookingStatus): string {
    const map: Record<BookingStatus, string> = {
      new: 'New',
      contacted: 'Contacted',
      quoted: 'Quoted',
      confirmed: 'Confirmed',
      vehicle_assigned: 'Vehicle Assigned',
      driver_assigned: 'Driver Assigned',
      completed: 'Completed',
      cancelled: 'Cancelled',
    };
    return map[status] || status;
  }
}

export const bookingService = new BookingService();
