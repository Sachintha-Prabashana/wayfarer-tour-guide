import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Calendar,
  Users,
  Search,
  ArrowRight,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { useGuideAssignmentsQuery } from '@/hooks/queries/useGuidePortalQuery';

export const GuideAssignmentsPage: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { data: assignments, isLoading } = useGuideAssignmentsQuery();

  const filteredList = (assignments || []).filter((item) => {
    // Status filter
    if (filterStatus === 'UPCOMING' && !(item.status === 'CONFIRMED' || item.status === 'ASSIGNED' || item.status === 'NEW')) {
      return false;
    }
    if (filterStatus === 'ACTIVE' && item.status !== 'IN_PROGRESS') {
      return false;
    }
    if (filterStatus === 'COMPLETED' && item.status !== 'COMPLETED') {
      return false;
    }

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchRef = item.bookingReference.toLowerCase().includes(term);
      const matchCustomer = item.customerName.toLowerCase().includes(term);
      const matchTour = item.tour?.title?.toLowerCase().includes(term);
      return matchRef || matchCustomer || matchTour;
    }

    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-slate-900">Assigned Tours & Trips</h1>
          <p className="text-xs text-slate-500 mt-1">
            Access your assigned guest rosters, itinerary waypoints, and update live tour statuses.
          </p>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by ref, guest, or tour..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:border-[#ca9e48] transition"
          />
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: 'ALL', label: 'All Tours' },
            { id: 'ACTIVE', label: 'Active Now' },
            { id: 'UPCOMING', label: 'Upcoming' },
            { id: 'COMPLETED', label: 'Completed' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                filterStatus === tab.id
                  ? 'bg-[#1c1924] text-[#ca9e48]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tours List */}
      {isLoading ? (
        <div className="p-12 text-center text-sm text-slate-400">Loading assigned tours...</div>
      ) : filteredList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <Compass className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">No tours match your criteria</h3>
          <p className="text-xs text-slate-500">
            {searchTerm ? 'Try adjusting your search keywords.' : 'No assignments found in this category.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredList.map((assignment) => (
            <div
              key={assignment.id}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-[#ca9e48]/60 transition flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                    {assignment.bookingReference}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      assignment.status === 'IN_PROGRESS'
                        ? 'bg-emerald-100 text-emerald-800'
                        : assignment.status === 'COMPLETED'
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {assignment.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-400">
                    Created {new Date(assignment.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  {assignment.tour?.title || 'Custom Private Itinerary Tour'}
                </h3>

                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#ca9e48]" />
                    <span>
                      {new Date(assignment.startDate).toLocaleDateString()}
                      {assignment.endDate ? ` — ${new Date(assignment.endDate).toLocaleDateString()}` : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#ca9e48]" />
                    <span>{assignment.adultsCount + assignment.childrenCount} Guests</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-slate-700">Lead:</span>
                    <span>{assignment.customerName}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
                <a
                  href={`tel:${assignment.customerPhone}`}
                  title="Call Guest"
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
                >
                  <Phone className="w-4 h-4 text-emerald-600" />
                </a>
                <a
                  href={`https://wa.me/${assignment.customerPhone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  title="WhatsApp Guest"
                  className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <Link
                  to={`/guide/assignments/${assignment.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-bold rounded-lg transition shadow-sm"
                >
                  <span>Trip Cockpit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
