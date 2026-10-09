import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useGuideAssignmentsQuery } from '@/hooks/queries/useGuidePortalQuery';

export const GuideCalendarPage: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { data: assignments } = useGuideAssignmentsQuery();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const resetToToday = () => setCurrentDate(new Date());

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  // Compute days in month
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Helper to check if a day has bookings
  const getDayTours = (day: number) => {
    if (!assignments) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const targetDate = new Date(dateStr);

    return assignments.filter((a) => {
      const start = new Date(a.startDate);
      const end = a.endDate ? new Date(a.endDate) : new Date(start);
      // Strip time
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);
      targetDate.setHours(12, 0, 0, 0);
      return targetDate >= start && targetDate <= end;
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-slate-900">Tour Schedule & Calendar</h1>
          <p className="text-xs text-slate-500 mt-1">
            View your operational dispatch calendar and upcoming multi-day tours.
          </p>
        </div>
        <button
          onClick={resetToToday}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold self-start"
        >
          Today
        </button>
      </div>

      {/* Calendar Header Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-[#ca9e48]" />
            {monthName} {year}
          </h2>
          <div className="flex items-center gap-1">
            <button
              onClick={prevMonth}
              className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center font-semibold text-xs text-slate-500 border-b border-slate-100 pb-2">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="min-h-[70px] sm:min-h-[90px] rounded-xl bg-slate-50/50" />;
            }

            const dayTours = getDayTours(day);
            const isToday =
              day === new Date().getDate() &&
              month === new Date().getMonth() &&
              year === new Date().getFullYear();

            return (
              <div
                key={`day-${day}`}
                className={`min-h-[70px] sm:min-h-[90px] p-2 rounded-xl border transition flex flex-col justify-between text-left ${
                  isToday
                    ? 'border-[#ca9e48] bg-amber-50/30'
                    : dayTours.length > 0
                    ? 'border-slate-200 bg-white hover:border-[#ca9e48]/60 shadow-xs'
                    : 'border-slate-100 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                      isToday ? 'bg-[#ca9e48] text-[#1c1924]' : 'text-slate-700'
                    }`}
                  >
                    {day}
                  </span>
                </div>

                {dayTours.length > 0 && (
                  <div className="space-y-1 mt-1">
                    {dayTours.map((t) => (
                      <Link
                        key={t.id}
                        to={`/guide/assignments/${t.id}`}
                        className="block px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 text-[10px] font-semibold truncate hover:bg-emerald-200 transition"
                      >
                        {t.tour?.title?.substring(0, 14) || t.bookingReference}...
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
