import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Compass,
  Calendar,
  Users,
  ArrowLeft,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Car,
  CheckCircle2,
  Clock,
  Send,
  FileText,
  Navigation,
  AlertCircle,
} from 'lucide-react';
import {
  useGuideAssignmentDetailQuery,
  useGuideTripActionMutation,
} from '@/hooks/queries/useGuidePortalQuery';
import { GUIDE_ROUTES } from '@/routes/routePaths';

export const GuideTripDetailPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const parsedId = bookingId ? parseInt(bookingId, 10) : null;

  const { data: trip, isLoading, isError } = useGuideAssignmentDetailQuery(parsedId);
  const tripActionMutation = useGuideTripActionMutation(parsedId || 0);

  const [logNote, setLogNote] = useState('');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-sm text-slate-400">
        Loading trip details...
      </div>
    );
  }

  if (isError || !trip) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-lg font-bold text-slate-800">Trip Assignment Not Found</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          The requested booking assignment could not be loaded or is not assigned to your guide account.
        </p>
        <Link
          to={GUIDE_ROUTES.ASSIGNMENTS}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#ca9e48] text-[#1c1924] rounded-lg text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Tours
        </Link>
      </div>
    );
  }

  const handleAction = (actionType: 'ACKNOWLEDGE' | 'START_TRIP' | 'COMPLETE_TRIP') => {
    tripActionMutation.mutate({ actionType });
  };

  const handleAddLogNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logNote.trim()) return;
    tripActionMutation.mutate(
      { actionType: 'ADD_NOTE', note: logNote.trim() },
      {
        onSuccess: () => {
          setLogNote('');
          setIsLogModalOpen(false);
        },
      }
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Back Link */}
      <Link
        to={GUIDE_ROUTES.ASSIGNMENTS}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Tours List
      </Link>

      {/* Hero Trip Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                {trip.bookingReference}
              </span>
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  trip.status === 'IN_PROGRESS'
                    ? 'bg-emerald-100 text-emerald-800'
                    : trip.status === 'COMPLETED'
                    ? 'bg-slate-100 text-slate-600'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {trip.status.replace('_', ' ')}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {trip.tour?.title || 'Custom Tour Booking'}
            </h1>
          </div>

          {/* Guide Quick Status Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {trip.status === 'NEW' && (
              <button
                disabled={tripActionMutation.isPending}
                onClick={() => handleAction('ACKNOWLEDGE')}
                className="px-4 py-2 bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                Acknowledge Assignment
              </button>
            )}

            {(trip.status === 'CONFIRMED' || trip.status === 'ASSIGNED' || trip.status === 'NEW') && (
              <button
                disabled={tripActionMutation.isPending}
                onClick={() => handleAction('START_TRIP')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
              >
                <Compass className="w-4 h-4" />
                Start Tour (Day 1)
              </button>
            )}

            {trip.status === 'IN_PROGRESS' && (
              <button
                disabled={tripActionMutation.isPending}
                onClick={() => handleAction('COMPLETE_TRIP')}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Conclude & Complete Tour
              </button>
            )}

            <button
              onClick={() => setIsLogModalOpen(true)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-[#ca9e48]" />
              Add Field Log
            </button>
          </div>
        </div>

        {/* Trip Core Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-600">
          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Dates</span>
            <div className="font-semibold text-slate-800 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#ca9e48]" />
              {new Date(trip.startDate).toLocaleDateString()}
              {trip.endDate ? ` - ${new Date(trip.endDate).toLocaleDateString()}` : ''}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Travelers</span>
            <div className="font-semibold text-slate-800 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#ca9e48]" />
              {trip.adultsCount} Adults {trip.childrenCount > 0 ? `, ${trip.childrenCount} Kids` : ''}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Pickup Location</span>
            <div className="font-semibold text-slate-800 flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#ca9e48] shrink-0" />
              <span className="truncate">{trip.pickupLocation || 'Bandaranaike Intl Airport (CMB)'}</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Duration</span>
            <div className="font-semibold text-slate-800 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#ca9e48]" />
              {trip.tour?.durationDays || 1} Days / {trip.tour?.durationNights || 0} Nights
            </div>
          </div>
        </div>
      </div>

      {/* Guest & Driver Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Guest Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#ca9e48]" />
            Guest / Passenger Roster
          </h3>

          <div className="space-y-2">
            <p className="text-base font-bold text-slate-800">{trip.customerName}</p>
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{trip.customerPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{trip.customerEmail}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={`tel:${trip.customerPhone}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                Call Lead Guest
              </a>
              <a
                href={`https://wa.me/${trip.customerPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Chauffeur / Vehicle Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Car className="w-4 h-4 text-[#ca9e48]" />
            Assigned Vehicle & Chauffeur
          </h3>

          {trip.assignedDriver ? (
            <div className="space-y-2">
              <p className="text-base font-bold text-slate-800">{trip.assignedDriver.name}</p>
              <div className="space-y-1 text-xs text-slate-600">
                <p>License: {trip.assignedDriver.licenseNumber || 'Verified'}</p>
                <p>
                  Vehicle: {trip.assignedVehicle?.modelName || 'Air-Conditioned Private Vehicle'} (
                  {trip.assignedVehicle?.licensePlate || 'Fleet'})
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${trip.assignedDriver.phone}`}
                  className="w-full flex items-center justify-center gap-1.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#ca9e48]" />
                  Call Chauffeur ({trip.assignedDriver.phone})
                </a>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-500 text-center">
              Chauffeur assignment in progress by dispatch.
            </div>
          )}
        </div>
      </div>

      {/* Special Notes & Logs */}
      {trip.specialNotes && (
        <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-5 space-y-2">
          <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#ca9e48]" />
            Special Requests & Tour Log History
          </h3>
          <p className="text-xs text-amber-950 whitespace-pre-wrap font-sans leading-relaxed">
            {trip.specialNotes}
          </p>
        </div>
      )}

      {/* Detailed Itinerary Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-[#ca9e48]" />
            Tour Itinerary Schedule
          </h3>
          <span className="text-xs text-slate-500">
            {trip.tour?.itinerary?.length || 0} Scheduled Days
          </span>
        </div>

        {trip.tour?.itinerary && trip.tour.itinerary.length > 0 ? (
          <div className="space-y-6">
            {trip.tour.itinerary.map((dayItem, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-9 h-9 rounded-full bg-[#1c1924] text-[#ca9e48] flex items-center justify-center font-bold text-xs shadow shrink-0">
                    D{dayItem.day || idx + 1}
                  </div>
                  {idx < (trip.tour?.itinerary?.length || 1) - 1 && (
                    <div className="w-0.5 flex-1 bg-slate-200 my-1 group-hover:bg-[#ca9e48]/40 transition" />
                  )}
                </div>

                <div className="flex-1 pb-6 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">{dayItem.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{dayItem.description}</p>

                  {dayItem.activities && dayItem.activities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dayItem.activities.map((act: string, aIdx: number) => (
                        <span
                          key={aIdx}
                          className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px]"
                        >
                          ✓ {act}
                        </span>
                      ))}
                    </div>
                  )}

                  {dayItem.accommodation && (
                    <p className="text-[11px] text-slate-500 italic pt-1">
                      Stay: {dayItem.accommodation}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-slate-500">
            Standard tour itinerary applies. Check with back-office dispatch for customized waypoints.
          </div>
        )}
      </div>

      {/* Add Field Log Note Modal */}
      {isLogModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
            <h3 className="text-base font-bold text-slate-900">Add Field / Tour Status Note</h3>
            <p className="text-xs text-slate-500">
              Log arrival at attractions, weather/traffic conditions, guest preferences, or milestone completions.
            </p>

            <form onSubmit={handleAddLogNote} className="space-y-4">
              <textarea
                rows={4}
                required
                value={logNote}
                onChange={(e) => setLogNote(e.target.value)}
                placeholder="E.g. Reached Sigiriya Rock Fortress on schedule. Guests requested extra stop at Spice Garden..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48]"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsLogModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={tripActionMutation.isPending}
                  className="px-4 py-2 bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
