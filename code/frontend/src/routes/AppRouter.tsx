import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { PUBLIC_ROUTES, ADMIN_ROUTES, GUIDE_ROUTES } from './routePaths';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { GuidePortalLayout } from '@/layouts/GuidePortalLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Public Page Components
import { HomePage } from '@/pages/public/HomePage';
import { ToursPage } from '@/pages/public/ToursPage';
import { TourDetailsPage } from '@/pages/public/TourDetailsPage';
import { QuoteRequestPage } from '@/pages/public/QuoteRequestPage';
import { VehicleDetailsPage } from '@/pages/public/VehicleDetailsPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { ReviewSubmissionPage } from '@/pages/public/ReviewSubmissionPage';
import { GuidesDirectoryPage } from '@/pages/public/GuidesDirectoryPage';

// Guide Portal Page Components
import { GuideDashboardPage } from '@/pages/guide/GuideDashboardPage';
import { GuideAssignmentsPage } from '@/pages/guide/GuideAssignmentsPage';
import { GuideTripDetailPage } from '@/pages/guide/GuideTripDetailPage';
import { GuideCalendarPage } from '@/pages/guide/GuideCalendarPage';
import { GuideProfilePage } from '@/pages/guide/GuideProfilePage';

// Admin Page Components
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { AdminBookingsPage } from '@/pages/admin/AdminBookingsPage';
import { AdminToursPage } from '@/pages/admin/AdminToursPage';
import { AdminTourEditorPage } from '@/pages/admin/AdminTourEditorPage';
import { AdminDestinationsPage } from '@/pages/admin/AdminDestinationsPage';
import { AdminFleetPage } from '@/pages/admin/AdminFleetPage';
import { AdminReviewsPage } from '@/pages/admin/AdminReviewsPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

const NotFoundPage: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
    <span className="text-6xl">🧭</span>
    <h1 className="text-3xl font-bold text-slate-800">404 - Page Not Found</h1>
    <p className="text-slate-500 max-w-md">
      The page or route you are looking for does not exist in the Wayfarer application.
    </p>
    <Link
      to={PUBLIC_ROUTES.HOME}
      className="px-4 py-2 bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] rounded-xl transition text-sm font-bold shadow-md"
    >
      Return Home
    </Link>
  </div>
);

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Client Routes with Public Layout */}
        <Route element={<PublicLayout />}>
          <Route path={PUBLIC_ROUTES.HOME} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.TOURS} element={<ToursPage />} />
          <Route path={PUBLIC_ROUTES.TOUR_DETAILS} element={<TourDetailsPage />} />
          <Route path={PUBLIC_ROUTES.FLEET} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.FLEET_DETAILS} element={<VehicleDetailsPage />} />
          <Route path={PUBLIC_ROUTES.GUIDES} element={<GuidesDirectoryPage />} />
          <Route path={PUBLIC_ROUTES.DESTINATIONS} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.DESTINATION_DETAILS} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.CUSTOM_TOUR} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.BOOKING} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.QUOTE_REQUEST} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.REVIEWS} element={<ReviewSubmissionPage />} />
          <Route path="/review" element={<ReviewSubmissionPage />} />
          <Route path={PUBLIC_ROUTES.ABOUT} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={PUBLIC_ROUTES.LOGIN} element={<QuoteRequestPage />} />
        </Route>

        {/* Guide Portal Routes (Protected for GUIDE & ADMIN roles) */}
        <Route element={<ProtectedRoute allowedRoles={['GUIDE', 'ADMIN']} />}>
          <Route element={<GuidePortalLayout />}>
            <Route path={GUIDE_ROUTES.ROOT} element={<GuideDashboardPage />} />
            <Route path={GUIDE_ROUTES.DASHBOARD} element={<GuideDashboardPage />} />
            <Route path={GUIDE_ROUTES.ASSIGNMENTS} element={<GuideAssignmentsPage />} />
            <Route path={GUIDE_ROUTES.ASSIGNMENT_DETAIL} element={<GuideTripDetailPage />} />
            <Route path={GUIDE_ROUTES.CALENDAR} element={<GuideCalendarPage />} />
            <Route path={GUIDE_ROUTES.PROFILE} element={<GuideProfilePage />} />
          </Route>
        </Route>

        {/* Protected Admin Back-Office Management Routes */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route element={<AdminLayout />}>
            <Route path={ADMIN_ROUTES.ROOT} element={<AdminDashboardPage />} />
            <Route path={ADMIN_ROUTES.DASHBOARD} element={<AdminDashboardPage />} />
            <Route path={ADMIN_ROUTES.BOOKINGS} element={<AdminBookingsPage />} />
            <Route path={ADMIN_ROUTES.BOOKING_DETAILS} element={<AdminBookingsPage />} />
            <Route path={ADMIN_ROUTES.QUOTES} element={<AdminBookingsPage />} />
            <Route path={ADMIN_ROUTES.TOURS} element={<AdminToursPage />} />
            <Route path={ADMIN_ROUTES.TOUR_CREATE} element={<AdminTourEditorPage />} />
            <Route path={ADMIN_ROUTES.TOUR_EDIT} element={<AdminTourEditorPage />} />
            <Route path={ADMIN_ROUTES.FLEET} element={<AdminFleetPage />} />
            <Route path={ADMIN_ROUTES.PARTNERS} element={<AdminFleetPage />} />
            <Route path={ADMIN_ROUTES.DESTINATIONS} element={<AdminDestinationsPage />} />
            <Route path={ADMIN_ROUTES.REVIEWS} element={<AdminReviewsPage />} />
            <Route path={ADMIN_ROUTES.SETTINGS} element={<AdminSettingsPage />} />
          </Route>
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
