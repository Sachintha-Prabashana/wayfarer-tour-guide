import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Utensils, Hotel, Car, Check } from 'lucide-react';
import type { ItineraryDay } from '@/types/tour';

interface TourItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export const TourItineraryTimeline: React.FC<TourItineraryTimelineProps> = ({ itinerary }) => {
  // Track open day accordions (default open day 1 & 2)
  const [openDays, setOpenDays] = useState<number[]>([1, 2]);

  if (!itinerary || itinerary.length === 0) {
    return null;
  }

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum],
    );
  };

  const expandAll = () => {
    setOpenDays(itinerary.map((d) => d.day));
  };

  const collapseAll = () => {
    setOpenDays([]);
  };

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      {/* Header & Toggle All */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8069bf]">
            <Calendar className="w-4 h-4 text-[#8069bf]" />
            <span>DAY-BY-DAY ITINERARY</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
            Your Complete Travel Timeline
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="text-xs font-semibold text-[#8069bf] hover:underline cursor-pointer"
          >
            Expand All
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={collapseAll}
            className="text-xs font-semibold text-slate-500 hover:underline cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Days Timeline Accordion List */}
      <div className="space-y-4">
        {itinerary.map((dayItem) => {
          const isOpen = openDays.includes(dayItem.day);

          return (
            <div
              key={dayItem.day}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'border-[#8069bf]/40 shadow-sm bg-white'
                  : 'border-slate-200/80 bg-[#faf8f5]/60 hover:border-slate-300'
              }`}
            >
              {/* Accordion Header */}
              <button
                type="button"
                onClick={() => toggleDay(dayItem.day)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#8069bf] text-white shadow-xs'
                        : 'bg-[#8069bf]/15 text-[#6752A5] group-hover:bg-[#8069bf] group-hover:text-white'
                    }`}
                  >
                    D{dayItem.day}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#1F1B26] truncate group-hover:text-[#8069bf] transition-colors">
                      {dayItem.title}
                    </h3>
                    {dayItem.subtitle && (
                      <p className="text-xs text-slate-500 truncate font-light">
                        {dayItem.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {dayItem.driveInfo && (
                    <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] bg-slate-100 text-slate-600 font-medium">
                      <Car className="w-3 h-3 text-[#C9A74D]" />
                      <span>{dayItem.driveInfo.split('·')[0].trim()}</span>
                    </span>
                  )}
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 group-hover:text-[#8069bf]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-[#8069bf]" />
                  )}
                </div>
              </button>

              {/* Accordion Body */}
              {isOpen && (
                <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 space-y-4 animate-fade-in">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-light pt-3">
                    {dayItem.description}
                  </p>

                  {/* Day Activities Checklist */}
                  {dayItem.activities && dayItem.activities.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-xs font-semibold text-[#1F1B26] uppercase tracking-wider block">
                        Included Day Activities:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {dayItem.activities.map((act, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                            <Check className="w-3.5 h-3.5 text-[#C9A74D] shrink-0" />
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Day Meta Info Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100/80 text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      {dayItem.driveInfo && (
                        <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                          <Car className="w-3.5 h-3.5 text-[#8069bf]" />
                          <span>{dayItem.driveInfo}</span>
                        </div>
                      )}

                      {dayItem.meals && dayItem.meals.length > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                          <Utensils className="w-3.5 h-3.5 text-[#C9A74D]" />
                          <span>Meals: {dayItem.meals.join(', ')}</span>
                        </div>
                      )}
                    </div>

                    {dayItem.accommodation && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1b3829]/10 text-[#1b3829] font-semibold">
                        <Hotel className="w-3.5 h-3.5" />
                        <span>Stay: {dayItem.accommodation}</span>
                      </div>
                    )}
                  </div>

                  {/* Day Context Image if provided */}
                  {dayItem.image && (
                    <div className="relative h-44 sm:h-52 w-full rounded-2xl overflow-hidden mt-3">
                      <img
                        src={dayItem.image}
                        alt={dayItem.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
