import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { PUBLIC_ROUTES } from './routePaths'
import { PublicLayout } from '@/layouts/PublicLayout'

// Page Components
import { HomePage } from '@/pages/public/HomePage'
import { ToursPage } from '@/pages/public/ToursPage'
import { TourDetailsPage } from '@/pages/public/TourDetailsPage'
import { QuoteRequestPage } from '@/pages/public/QuoteRequestPage'
import { VehicleDetailsPage } from '@/pages/public/VehicleDetailsPage'
import { ContactPage } from '@/pages/public/ContactPage'

const NotFoundPage: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
    <span className="text-6xl">🧭</span>
    <h1 className="text-3xl font-bold text-slate-200">404 - Page Not Found</h1>
    <p className="text-slate-400 max-w-md">
      The page or route you are looking for does not exist in the Wayfarer application.
    </p>
    <Link
      to={PUBLIC_ROUTES.HOME}
      className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition text-sm font-semibold"
    >
      Return Home
    </Link>
  </div>
)

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Client Routes with Public Layout */}
        <Route element={<PublicLayout />}>
          <Route path={PUBLIC_ROUTES.HOME} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.TOURS} element={<ToursPage />} />
          <Route path={PUBLIC_ROUTES.TOUR_DETAILS} element={<TourDetailsPage />} />
          <Route path={PUBLIC_ROUTES.FLEET_DETAILS} element={<VehicleDetailsPage />} />
          <Route path={PUBLIC_ROUTES.DESTINATIONS} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.DESTINATION_DETAILS} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.CUSTOM_TOUR} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.BOOKING} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.QUOTE_REQUEST} element={<QuoteRequestPage />} />
          <Route path={PUBLIC_ROUTES.REVIEWS} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.ABOUT} element={<HomePage />} />
          <Route path={PUBLIC_ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={PUBLIC_ROUTES.LOGIN} element={<QuoteRequestPage />} />
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
