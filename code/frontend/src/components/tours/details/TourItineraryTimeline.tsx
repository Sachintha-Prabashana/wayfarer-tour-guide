import React, { useState } from 'react';
import { Calendar, ChevronDown, Utensils, Hotel, Car, Check } from 'lucide-react';
import type { ItineraryDay } from '@/types/tour';

interface TourItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export const TourItineraryTimeline: React.FC<TourItineraryTimelineProps> = ({ itinerary }) => {
  // Track open day accordions (default open day 1 for a cleaner initial UX)
  const [openDays, setOpenDays] = useState<number[]>([1]);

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
    <div className="space-y-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#ece6d9] shadow-xs">
      {/* Header & Toggle All */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#8069bf]/10 text-[#8069bf] flex items-center justify-center shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#8069bf] block leading-none mb-1">
              DAY-BY-DAY ITINERARY
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#1F1B26] leading-tight">
              Tour Timeline & Daily Experience
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-xs">
          <button
            type="button"
            onClick={expandAll}
            className="font-semibold text-[#8069bf] hover:text-[#6752a5] transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={collapseAll}
            className="font-medium text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Days Timeline Accordion List */}
      <div className="space-y-2.5">
        {itinerary.map((dayItem) => {
          const isOpen = openDays.includes(dayItem.day);
          const hasMeta = Boolean(
            dayItem.driveInfo ||
            (dayItem.meals && dayItem.meals.length > 0) ||
            dayItem.accommodation,
          );
          const hasActivities = Boolean(dayItem.activities && dayItem.activities.length > 0);

          return (
            <div
              key={dayItem.day}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'border-[#8069bf]/40 bg-white shadow-xs border-l-4 border-l-[#8069bf]'
                  : 'border-slate-200/80 bg-[#faf8f5]/50 hover:bg-[#faf8f5] hover:border-slate-300'
              }`}
            >
              {/* Accordion Header */}
              <button
                type="button"
                onClick={() => toggleDay(dayItem.day)}
                className="w-full px-3.5 py-3 sm:px-4 sm:py-3 flex items-center justify-between gap-3 text-left cursor-pointer group"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#8069bf] text-white shadow-xs'
                        : 'bg-[#8069bf]/10 text-[#6752a5] group-hover:bg-[#8069bf] group-hover:text-white'
                    }`}
                  >
                    D{dayItem.day}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1F1B26] truncate group-hover:text-[#8069bf] transition-colors">
                      {dayItem.title}
                    </h3>
                    {dayItem.subtitle && (
                      <p className="text-[11px] text-slate-500 truncate font-light mt-0.5">
                        {dayItem.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {dayItem.driveInfo && !isOpen && (
                    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] bg-slate-100 text-slate-600 font-medium">
                      <Car className="w-2.5 h-2.5 text-[#ca9e48]" />
                      <span>{dayItem.driveInfo.split('·')[0].trim()}</span>
                    </span>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 group-hover:text-[#8069bf] ${
                      isOpen ? 'rotate-180 text-[#8069bf]' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Dynamic Content Body (sized only to what is available) */}
              {isOpen && (
                <div className="px-3.5 pb-3.5 pt-2 sm:px-4 sm:pb-4 border-t border-slate-100 space-y-3">
                  {dayItem.description && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {dayItem.description}
                    </p>
                  )}

                  {/* Day Activities Checklist (Conditional) */}
                  {hasActivities && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Included Activities:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {dayItem.activities!.map((act, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50/80 px-2.5 py-1 rounded-md border border-slate-100"
                          >
                            <Check className="w-3 h-3 text-[#ca9e48] shrink-0" />
                            <span className="truncate">{act}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Day Meta Info Footer (Rendered ONLY if meta exists) */}
                  {hasMeta && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px]">
                      <div className="flex flex-wrap items-center gap-3">
                        {dayItem.driveInfo && (
                          <div className="flex items-center gap-1 text-slate-600 font-medium">
                            <Car className="w-3 h-3 text-[#8069bf]" />
                            <span>{dayItem.driveInfo}</span>
                          </div>
                        )}

                        {dayItem.meals && dayItem.meals.length > 0 && (
                          <div className="flex items-center gap-1 text-slate-600 font-medium">
                            <Utensils className="w-3 h-3 text-[#ca9e48]" />
                            <span>Meals: {dayItem.meals.join(', ')}</span>
                          </div>
                        )}
                      </div>

                      {dayItem.accommodation && (
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1b3829]/10 text-[#1b3829] font-semibold text-[10px]">
                          <Hotel className="w-3 h-3" />
                          <span>Stay: {dayItem.accommodation}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Day Context Image (Conditional) */}
                  {dayItem.image && (
                    <div className="relative h-36 sm:h-44 w-full rounded-xl overflow-hidden mt-2 border border-slate-100">
                      <img
                        src={dayItem.image}
                        alt={dayItem.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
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
