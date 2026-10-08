import React, { useState } from 'react';
import type { TourPackage, ItineraryDay } from '@/types/tour';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Input } from '@/components/ui/Input';
import { FormMessage } from '@/components/ui/FormMessage';
import { cn } from '@/utils/cn';
import {
  CalendarDays,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Car,
  Hotel,
  Utensils,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Check,
} from 'lucide-react';

interface ItineraryBuilderProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
  errors?: Record<string, string>;
}

const MEAL_OPTIONS = ['Breakfast', 'Lunch', 'Dinner', 'High Tea', 'Picnic Lunch'];

export const ItineraryBuilder: React.FC<ItineraryBuilderProps> = ({ formData, onChange, errors }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [activityInputs, setActivityInputs] = useState<Record<number, string>>({});

  const days: ItineraryDay[] = formData.itinerary || [];

  const updateDaysList = (newDays: ItineraryDay[]) => {
    // Re-index days 1 to N
    const reindexed = newDays.map((d, index) => ({
      ...d,
      day: index + 1,
    }));
    onChange({
      itinerary: reindexed,
      durationDays: Math.max(1, reindexed.length),
      durationNights: reindexed.length > 1 ? reindexed.length - 1 : 1,
    });
  };

  const handleAddDay = () => {
    const nextDayNum = days.length + 1;
    const newDay: ItineraryDay = {
      day: nextDayNum,
      title: `Day ${nextDayNum}: Scenic Journey & Exploration`,
      subtitle: 'En-route Highlights & Stay',
      description:
        'Morning breakfast followed by chauffeured journey through scenic landscapes, visiting key cultural and natural landmarks.',
      driveInfo: 'Approx 90 km • 2.5 Hours scenic drive',
      meals: ['Breakfast', 'Dinner'],
      accommodation: 'Curated 4★ / 5★ Luxury Boutique Resort',
      activities: ['Guided Site Exploration', 'Scenic Photography Stops'],
    };

    const updated = [...days, newDay];
    updateDaysList(updated);
    setExpandedDay(nextDayNum);
  };

  const handleUpdateDay = (index: number, partial: Partial<ItineraryDay>) => {
    const copy = [...days];
    copy[index] = { ...copy[index], ...partial };
    updateDaysList(copy);
  };

  const handleRemoveDay = (index: number) => {
    const copy = days.filter((_, i) => i !== index);
    updateDaysList(copy);
    if (expandedDay === index + 1) {
      setExpandedDay(Math.max(1, index));
    }
  };

  const handleMoveDay = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= days.length) return;
    const copy = [...days];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    updateDaysList(copy);
    setExpandedDay(target + 1);
  };

  const handleToggleMeal = (index: number, meal: string) => {
    const currentMeals = days[index].meals || [];
    const exists = currentMeals.includes(meal);
    const updatedMeals = exists ? currentMeals.filter((m) => m !== meal) : [...currentMeals, meal];
    handleUpdateDay(index, { meals: updatedMeals });
  };

  const handleAddActivityTag = (index: number) => {
    const val = activityInputs[index]?.trim();
    if (!val) return;
    const currentActs = days[index].activities || [];
    handleUpdateDay(index, { activities: [...currentActs, val] });
    setActivityInputs((prev) => ({ ...prev, [index]: '' }));
  };

  const handleRemoveActivityTag = (dayIndex: number, actIndex: number) => {
    const currentActs = days[dayIndex].activities || [];
    handleUpdateDay(dayIndex, {
      activities: currentActs.filter((_, i) => i !== actIndex),
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#8069BF]/10 text-[#8069BF] flex items-center justify-center font-bold">
              <CalendarDays className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
                Day-by-Day Itinerary Schedule ({days.length} Days Planned)
              </h3>
              <p className="text-xs text-slate-500">
                Detailed step-by-step program shown on the client-facing interactive itinerary
                timeline.
              </p>
            </div>
          </div>

          <AdminButton
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={handleAddDay}
          >
            Add Next Itinerary Day
          </AdminButton>
        </div>

        {errors?.itinerary && <FormMessage error={errors.itinerary} className="text-xs font-semibold" />}

        {days.length === 0 ? (
          <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-3">
            <span className="text-3xl">📅</span>
            <div className="text-sm font-bold text-slate-700">No Itinerary Days Defined</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Start building the package journey by clicking "Add Next Itinerary Day".
            </p>
            <AdminButton
              variant="primary"
              icon={<Plus className="w-3.5 h-3.5" />}
              onClick={handleAddDay}
              className="mt-2"
            >
              Add Day 1
            </AdminButton>
          </div>
        ) : (
          <div className="space-y-4">
            {days.map((dayItem, idx) => {
              const isExpanded = expandedDay === dayItem.day;

              return (
                <div
                  key={`day-${dayItem.day}-${idx}`}
                  className={`rounded-2xl border transition-all ${
                    isExpanded
                      ? 'border-[#8069BF] bg-white shadow-md ring-1 ring-[#8069BF]/20'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                  }`}
                >
                  {/* Day Header Accordion Trigger */}
                  <div
                    onClick={() => setExpandedDay(isExpanded ? null : dayItem.day)}
                    className="p-4 sm:px-5 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8069BF] to-[#6752A5] text-white flex items-center justify-center font-extrabold text-xs shadow-xs shrink-0 font-outfit">
                        D{dayItem.day}
                      </div>

                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#1F1B26] truncate font-outfit">
                          {dayItem.title || `Day ${dayItem.day}`}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate flex items-center gap-2">
                          <span>{dayItem.subtitle || 'Custom Highlight'}</span>
                          {dayItem.driveInfo && (
                            <>
                              <span>•</span>
                              <span className="text-[#8069BF] font-semibold">
                                {dayItem.driveInfo}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Re-order & Delete Controls */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveDay(idx, 'up');
                        }}
                        disabled={idx === 0}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 flex items-center justify-center transition"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveDay(idx, 'down');
                        }}
                        disabled={idx === days.length - 1}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 disabled:opacity-20 flex items-center justify-center transition"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveDay(idx);
                        }}
                        className="w-7 h-7 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center transition"
                        title="Delete Day"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="text-slate-400 pl-1">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Day Detailed Form Body */}
                  {isExpanded && (
                    <div className="p-4 sm:p-6 border-t border-slate-100 space-y-4 bg-white rounded-b-2xl">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Day Title */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-slate-700">
                            Day Title <span className="text-rose-500">*</span>
                          </label>
                          <Input
                            value={dayItem.title}
                            onChange={(e) => handleUpdateDay(idx, { title: e.target.value })}
                            error={Boolean(errors?.[`itinerary.${idx}.title`])}
                            placeholder="e.g. Arrival in Sri Lanka & Scenic Sigiriya Transfer"
                            className="text-xs sm:text-sm font-semibold rounded-xl"
                          />
                          <FormMessage error={errors?.[`itinerary.${idx}.title`]} />
                        </div>

                        {/* Day Subtitle / Tag */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-slate-700">
                            Subtitle / Highlight Catchphrase
                          </label>
                          <Input
                            value={dayItem.subtitle || ''}
                            onChange={(e) => handleUpdateDay(idx, { subtitle: e.target.value })}
                            placeholder="e.g. UNESCO World Heritage & Wildlife Plains"
                            className="text-xs sm:text-sm rounded-xl"
                          />
                        </div>

                        {/* Travel Drive Info */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Car className="w-3.5 h-3.5 text-[#8069BF]" />
                            <span>Travel Distance & Drive Estimate</span>
                          </label>
                          <Input
                            value={dayItem.driveInfo || ''}
                            onChange={(e) => handleUpdateDay(idx, { driveInfo: e.target.value })}
                            placeholder="e.g. 145 km • 3.5 Hours Private Chauffeur Drive"
                            className="text-xs rounded-xl"
                          />
                        </div>

                        {/* Accommodation Hotel */}
                        <div className="space-y-1">
                          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Hotel className="w-3.5 h-3.5 text-amber-600" />
                            <span>Overnight Stay / Hotel Tier</span>
                          </label>
                          <Input
                            value={dayItem.accommodation || ''}
                            onChange={(e) =>
                              handleUpdateDay(idx, { accommodation: e.target.value })
                            }
                            placeholder="e.g. Heritance Kandalama / 5★ Luxury Eco Resort"
                            className="text-xs rounded-xl"
                          />
                        </div>

                        {/* Full Description */}
                        <div className="md:col-span-2 space-y-1">
                          <label className="block text-xs font-bold text-slate-700">
                            Day Narrative & Itinerary Schedule <span className="text-rose-500">*</span>
                          </label>
                          <textarea
                            rows={3}
                            value={dayItem.description}
                            onChange={(e) => handleUpdateDay(idx, { description: e.target.value })}
                            placeholder="Detailed schedule of the day from morning until overnight rest..."
                            className={cn(
                              'w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none transition resize-y',
                              errors?.[`itinerary.${idx}.description`]
                                ? 'border border-rose-400 bg-rose-50/30 focus:ring-2 focus:ring-rose-400/25'
                                : 'bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#8069BF]/20 focus:border-[#8069BF] focus:bg-white'
                            )}
                          />
                          <FormMessage error={errors?.[`itinerary.${idx}.description`]} />
                        </div>

                        {/* Meals Included Chips */}
                        <div className="md:col-span-2 space-y-1.5 pt-1">
                          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Utensils className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Meals Provided on this Day</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {MEAL_OPTIONS.map((meal) => {
                              const isSelected = dayItem.meals?.includes(meal);
                              return (
                                <button
                                  type="button"
                                  key={meal}
                                  onClick={() => handleToggleMeal(idx, meal)}
                                  className={`px-3 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-emerald-500 text-white border-emerald-600 shadow-2xs'
                                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3" />}
                                  <span>{meal}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Key Activities Tags */}
                        <div className="md:col-span-2 space-y-1.5 pt-1">
                          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-[#C9A74D]" />
                            <span>Day Activities & Sightseeing Highlights</span>
                          </label>

                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {dayItem.activities?.map((act, actIdx) => (
                              <span
                                key={`act-${actIdx}`}
                                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-[#8069BF]/10 text-[#8069BF] font-semibold border border-[#8069BF]/20"
                              >
                                <span>{act}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveActivityTag(idx, actIdx)}
                                  className="text-[#8069BF] hover:text-rose-600 font-bold ml-0.5"
                                >
                                  ✕
                                </button>
                              </span>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            <Input
                              value={activityInputs[idx] || ''}
                              onChange={(e) =>
                                setActivityInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                              }
                              placeholder="Add an activity (e.g., Sigiriya Rock Climb, Tea Tasting)..."
                              className="text-xs rounded-xl"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  handleAddActivityTag(idx);
                                }
                              }}
                            />
                            <AdminButton
                              type="button"
                              size="sm"
                              onClick={() => handleAddActivityTag(idx)}
                              className="rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white shrink-0"
                            >
                              Add Tag
                            </AdminButton>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
