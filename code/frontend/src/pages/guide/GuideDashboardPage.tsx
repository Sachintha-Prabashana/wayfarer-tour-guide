import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Calendar,
  Users,
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import {
  useGuidePortalProfileQuery,
  useGuideAssignmentsQuery,
} from '@/hooks/queries/useGuidePortalQuery';
import { GUIDE_ROUTES } from '@/routes/routePaths';

export const GuideDashboardPage: React.FC = () => {
  const { data: profile } = useGuidePortalProfileQuery();
  const { data: assignments, isLoading: isAssignmentsLoading } = useGuideAssignmentsQuery();

  const upcomingTrips = (assignments || []).filter(
    (a) => a.status === 'IN_PROGRESS' || a.status === 'CONFIRMED' || a.status === 'ASSIGNED' || a.status === 'NEW'
  );
  const activeTrip = assignments?.find((a) => a.status === 'IN_PROGRESS') || upcomingTrips[0];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1c1924] via-[#2d2838] to-[#1c1924] rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-slate-800">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#ca9e48]/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ca9e48]/20 text-[#ca9e48] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#ca9e48]/30">
              Field Operations Portal
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Ayubowan, {profile?.name || 'Guide'}!
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Manage your assigned tours, passenger rosters, daily itineraries, and field status updates in real-time.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={GUIDE_ROUTES.ASSIGNMENTS}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] font-bold text-sm transition shadow-md"
            >
              <Compass className="w-4 h-4" />
              View Assigned Tours
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Active / Next Trip</span>
            <Clock className="w-4 h-4 text-[#ca9e48]" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {profile?.activeTrips ?? 0}
          </p>
          <span className="text-[11px] text-slate-500">Tours in progress or imminent</span>
        </div>

        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Tours</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {profile?.totalTrips ?? 0}
          </p>
          <span className="text-[11px] text-emerald-600 font-medium">
            {profile?.completedTrips ?? 0} Completed
          </span>
        </div>

        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Rating</span>
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {profile?.rating ? Number(profile.rating).toFixed(1) : '5.0'}
          </p>
          <span className="text-[11px] text-slate-500">Guest satisfaction score</span>
        </div>

        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">License Status</span>
            <CheckCircle2 className="w-4 h-4 text-[#ca9e48]" />
          </div>
          <p className="text-sm font-bold text-slate-900 truncate">
            {profile?.sltdaLicenseNo ? `SLTDA ${profile.sltdaLicenseNo}` : 'Verified'}
          </p>
          <span className="text-[11px] text-emerald-600 font-medium">Licensed National Guide</span>
        </div>
      </div>

      {/* Featured Next / Active Trip Card */}
      {activeTrip ? (
        <div className="bg-white rounded-2xl border-2 border-[#ca9e48]/40 shadow-md p-6 overflow-hidden relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                  activeTrip.status === 'IN_PROGRESS'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {activeTrip.status === 'IN_PROGRESS' ? '● CURRENTLY ON TOUR' : 'NEXT UPCOMING ASSIGNMENT'}
              </span>
              <span className="text-xs font-mono font-semibold text-slate-500">
                Ref: {activeTrip.bookingReference}
              </span>
            </div>
            <Link
              to={`/guide/assignments/${activeTrip.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ca9e48] hover:text-[#9a752b] transition"
            >
              Open Full Trip Cockpit <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-3">
              <h2 className="text-xl font-bold text-slate-900">
                {activeTrip.tour?.title || 'Custom Private Itinerary Tour'}
              </h2>

              <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#ca9e48]" />
                  <span>
                    {new Date(activeTrip.startDate).toLocaleDateString()}
                    {activeTrip.endDate ? ` — ${new Date(activeTrip.endDate).toLocaleDateString()}` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#ca9e48]" />
                  <span>
                    {activeTrip.adultsCount} Adults
                    {activeTrip.childrenCount > 0 ? `, ${activeTrip.childrenCount} Kids` : ''}
                  </span>
                </div>
                {activeTrip.pickupLocation && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#ca9e48]" />
                    <span className="truncate max-w-xs">{activeTrip.pickupLocation}</span>
                  </div>
                )}
              </div>

              {activeTrip.specialNotes && (
                <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-900">
                  <span className="font-bold">Trip / Guest Notes: </span>
                  {activeTrip.specialNotes}
                </div>
              )}
            </div>

            {/* Guest & Driver Contact Quick Action */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Primary Contacts
              </span>
              <div>
                <p className="text-xs font-bold text-slate-800">{activeTrip.customerName}</p>
                <p className="text-[11px] text-slate-500">Lead Guest</p>
                <div className="flex items-center gap-2 mt-2">
                  <a
                    href={`tel:${activeTrip.customerPhone}`}
                    className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${activeTrip.customerPhone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {activeTrip.assignedDriver && (
                <div className="border-t border-slate-200 pt-2">
                  <p className="text-xs font-bold text-slate-800">{activeTrip.assignedDriver.name}</p>
                  <p className="text-[11px] text-slate-500">
                    Chauffeur ({activeTrip.assignedVehicle?.modelName || 'Vehicle'})
                  </p>
                  <a
                    href={`tel:${activeTrip.assignedDriver.phone}`}
                    className="mt-1.5 w-full flex items-center justify-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#ca9e48]" />
                    {activeTrip.assignedDriver.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3 shadow-sm">
          <Compass className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No active trips currently</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When dispatch assigns you to an upcoming tour, it will appear here with complete guest details and daily itinerary routes.
          </p>
        </div>
      )}

      {/* Upcoming Tours List Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Upcoming Schedule</h3>
          <Link
            to={GUIDE_ROUTES.ASSIGNMENTS}
            className="text-xs font-semibold text-[#ca9e48] hover:text-[#9a752b]"
          >
            View All ({assignments?.length || 0})
          </Link>
        </div>

        {isAssignmentsLoading ? (
          <div className="p-8 text-center text-sm text-slate-400">Loading assignments...</div>
        ) : upcomingTrips.length === 0 ? (
          <div className="p-6 bg-white rounded-xl border border-slate-200 text-center text-xs text-slate-500">
            No upcoming tour assignments scheduled.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingTrips.slice(0, 4).map((trip) => (
              <Link
                key={trip.id}
                to={`/guide/assignments/${trip.id}`}
                className="bg-white rounded-xl p-4 border border-slate-200 hover:border-[#ca9e48] hover:shadow-md transition flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                      {trip.bookingReference}
                    </span>
                    <span className="text-[11px] font-semibold text-[#ca9e48] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 line-clamp-1">
                    {trip.tour?.title || 'Custom Tour Booking'}
                  </h4>
                  <p className="text-xs text-slate-500">Guest: {trip.customerName}</p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(trip.startDate).toLocaleDateString()}</span>
                  <span>{trip.adultsCount + trip.childrenCount} Travelers</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
