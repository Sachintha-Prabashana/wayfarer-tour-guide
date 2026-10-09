/**
 * Centralized Route Paths definition for Wayfarer Tour Operations & Booking Platform.
 */

export const PUBLIC_ROUTES = {
  HOME: '/',
  TOURS: '/tours',
  TOUR_DETAILS: '/tours/:id',
  FLEET: '/fleet',
  FLEET_DETAILS: '/fleet/:id',
  GUIDES: '/guides',
  DESTINATIONS: '/destinations',
  DESTINATION_DETAILS: '/destinations/:id',
  CUSTOM_TOUR: '/custom-tour',
  BOOKING: '/custom-tour',
  QUOTE_REQUEST: '/custom-tour',
  REVIEWS: '/reviews',
  ABOUT: '/about',
  CONTACT: '/contact',
  LOGIN: '/login',
} as const;

export const GUIDE_ROUTES = {
  ROOT: '/guide',
  DASHBOARD: '/guide',
  ASSIGNMENTS: '/guide/assignments',
  ASSIGNMENT_DETAIL: '/guide/assignments/:bookingId',
  CALENDAR: '/guide/calendar',
  PROFILE: '/guide/profile',
} as const;

export const GUIDE_PORTAL_ROUTES = GUIDE_ROUTES;


export const ADMIN_ROUTES = {
  ROOT: '/admin',
  DASHBOARD: '/admin',
  BOOKINGS: '/admin/bookings',
  BOOKING_DETAILS: '/admin/bookings/:id',
  QUOTES: '/admin/quotes',
  TOURS: '/admin/tours',
  TOUR_CREATE: '/admin/tours/new',
  TOUR_EDIT: '/admin/tours/:id/edit',
  FLEET: '/admin/fleet',
  DRIVERS: '/admin/fleet',
  VEHICLE_DETAILS: '/admin/fleet/:id',
  DESTINATIONS: '/admin/destinations',
  REVIEWS: '/admin/reviews',
  PARTNERS: '/admin/partners',
  USERS: '/admin/users',
  SETTINGS: '/admin/settings',
  NOTIFICATIONS: '/admin/notifications',
} as const;

export const ROUTE_PATHS = {
  public: PUBLIC_ROUTES,
  guide: GUIDE_ROUTES,
  admin: ADMIN_ROUTES,
} as const;

// Helper functions for dynamic parameterized path construction
export const buildTourDetailPath = (id: string | number): string => `/tours/${id}`;
export const buildFleetDetailPath = (id: string | number): string => `/fleet/${id}`;
export const buildDestinationDetailPath = (id: string | number): string => `/destinations/${id}`;
export const buildAdminBookingDetailPath = (id: string | number): string => `/admin/bookings/${id}`;
export const buildAdminTourEditPath = (id: string | number): string => `/admin/tours/${id}/edit`;
export const buildAdminFleetDetailPath = (id: string | number): string => `/admin/fleet/${id}`;
