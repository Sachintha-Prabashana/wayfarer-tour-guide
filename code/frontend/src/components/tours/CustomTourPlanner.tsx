import React from 'react';
import { Sparkles, ChevronRight, Check } from 'lucide-react';
import { useItineraryStore } from '@/stores/itineraryStore';
import { Step01TravelDetails } from './Step01TravelDetails';
import { Step02DestinationsVehicle } from './Step02DestinationsVehicle';
import { Step03YourDetails } from './Step03YourDetails';
import { LiveOverviewSidebar } from './LiveOverviewSidebar';

export const CustomTourPlanner: React.FC = () => {
  const { currentStep, setCurrentStep } = useItineraryStore();

  const steps = [
    { number: 1, label: 'STEP 01', title: 'Travel Details' },
    { number: 2, label: 'STEP 02', title: 'Destinations & Vehicle' },
    { number: 3, label: 'STEP 03', title: 'Your Details' },
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Top Header Section matching Image 1 */}
      <div className="space-y-4 max-w-3xl">
        {/* Gold Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A74D]/15 border border-[#C9A74D]/40 text-[#96742a] text-[11px] font-extrabold uppercase tracking-widest shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A74D]" />
          <span>Bespoke Concierge Curation</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1F1B26] tracking-tight leading-tight">
          Plan Your Perfect Sri Lanka Trip
        </h1>

        {/* Subtitle */}
        <p className="text-[#79767D] text-sm sm:text-base leading-relaxed max-w-2xl">
          Tell us what you're looking for and we'll design an authentic, private route around your
          pacing, passions, and stay preferences.
        </p>
      </div>

      {/* 3-Step Progress Header Bar matching Image 1 */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#7C7296]/20 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st, idx) => {
            const isActive = currentStep === st.number;
            const isCompleted = currentStep > st.number;
            return (
              <div key={st.number} className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(st.number)}
                  className={`flex items-center gap-3.5 p-3 rounded-2xl w-full text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-[#F4F3F7] border border-[#8069BF]/40 shadow-xs'
                      : 'hover:bg-[#F4F3F7]/50'
                  }`}
                >
                  {/* Step Badge */}
                  <div
                    className={`w-10 h-10 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 transition ${
                      isActive
                        ? 'bg-[#8069BF] text-white shadow-md'
                        : isCompleted
                          ? 'bg-[#C9A74D] text-[#1F1B26]'
                          : 'bg-[#F4F3F7] border border-[#7C7296]/30 text-[#7C7296]'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : st.number}
                  </div>

                  {/* Step Titles */}
                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-[#8069BF]' : 'text-[#7C7296]'
                      }`}
                    >
                      {st.label}
                    </p>
                    <p
                      className={`text-xs font-extrabold truncate ${
                        isActive ? 'text-[#1F1B26]' : 'text-[#79767D]'
                      }`}
                    >
                      {st.title}
                    </p>
                  </div>
                </button>

                {/* Arrow Separator */}
                {idx < steps.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-stone-300 hidden md:block shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Two-Column Layout (Step Content + Live Overview Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Step Form (7 or 8 Cols) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {currentStep === 1 && <Step01TravelDetails />}
          {currentStep === 2 && <Step02DestinationsVehicle />}
          {currentStep === 3 && <Step03YourDetails />}
        </div>

        {/* Right Column: Live Overview Sidebar (5 or 4 Cols) */}
        <div className="lg:col-span-5 xl:col-span-4 sticky top-24">
          <LiveOverviewSidebar />
        </div>
      </div>
    </div>
  );
};
