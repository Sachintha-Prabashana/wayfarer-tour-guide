import React from 'react';
import {
  Sparkles,
  FileText,
  CheckCircle2,
  Clock,
  Award,
  XCircle,
} from 'lucide-react';
import type { BookingStatus } from '@/types/booking';
import { cn } from '@/utils/cn';

interface BookingStatusStepperProps {
  currentStatus: BookingStatus;
  onSelectStatus: (status: BookingStatus) => void;
  disabled?: boolean;
}

interface StepDef {
  key: BookingStatus;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  stepIndex: number;
}

const MAIN_STEPS: StepDef[] = [
  { key: 'NEW', label: 'New Request', shortLabel: 'New', icon: Sparkles, stepIndex: 0 },
  { key: 'QUOTED', label: 'Quoted', shortLabel: 'Quoted', icon: FileText, stepIndex: 1 },
  {
    key: 'CONFIRMED',
    label: 'Confirmed',
    shortLabel: 'Confirmed',
    icon: CheckCircle2,
    stepIndex: 2,
  },
  {
    key: 'IN_PROGRESS',
    label: 'In Progress / On Tour',
    shortLabel: 'In Progress',
    icon: Clock,
    stepIndex: 3,
  },
  { key: 'COMPLETED', label: 'Completed', shortLabel: 'Completed', icon: Award, stepIndex: 4 },
];

export const BookingStatusStepper: React.FC<BookingStatusStepperProps> = ({
  currentStatus,
  onSelectStatus,
  disabled = false,
}) => {
  const normalized = (currentStatus || '').toUpperCase() as BookingStatus;
  const isCancelled = normalized === 'CANCELLED';
  const currentStepObj = MAIN_STEPS.find((s) => s.key === normalized);
  const currentStepIndex = currentStepObj ? currentStepObj.stepIndex : isCancelled ? -1 : 0;

  return (
    <div className="space-y-3 bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#79767D]">
            Workflow Pipeline:
          </span>
          <span className="text-xs font-bold text-[#1F1B26] capitalize">
            {normalized.replace('_', ' ').toLowerCase()}
          </span>
        </div>

        {/* Cancelled toggle */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => onSelectStatus(isCancelled ? 'NEW' : 'CANCELLED')}
          className={cn(
            'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer',
            isCancelled
              ? 'bg-rose-500 text-white shadow-xs'
              : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50',
          )}
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>{isCancelled ? 'Cancelled (Click to Reopen)' : 'Cancel Booking'}</span>
        </button>
      </div>

      {/* Horizontal step bar */}
      <div className="relative overflow-x-auto py-2">
        <div className="flex items-center min-w-[500px] justify-between">
          {MAIN_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isPassed = !isCancelled && currentStepIndex > idx;
            const isCurrent = !isCancelled && currentStepIndex === idx;

            return (
              <React.Fragment key={step.key}>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectStatus(step.key)}
                  className={cn(
                    'group flex flex-col items-center gap-1.5 transition focus:outline-none cursor-pointer',
                    disabled && 'opacity-60 cursor-not-allowed',
                  )}
                  title={`Set status to ${step.label}`}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 border-2',
                      isCurrent &&
                        'bg-[#8069BF] border-[#8069BF] text-white shadow-md shadow-[#8069BF]/30 ring-4 ring-[#8069BF]/20 scale-110',
                      isPassed && 'bg-emerald-500 border-emerald-500 text-white hover:opacity-90',
                      !isCurrent &&
                        !isPassed &&
                        'bg-slate-100 border-slate-200 text-slate-400 hover:border-[#8069BF]/40 hover:text-[#8069BF]',
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={cn(
                      'text-[10px] font-semibold text-center whitespace-nowrap transition-colors max-w-[80px]',
                      isCurrent && 'text-[#8069BF] font-extrabold',
                      isPassed && 'text-emerald-700',
                      !isCurrent && !isPassed && 'text-slate-500 group-hover:text-[#8069BF]',
                    )}
                  >
                    {step.shortLabel}
                  </span>
                </button>

                {idx < MAIN_STEPS.length - 1 && (
                  <div
                    className={cn(
                      'flex-1 h-0.5 mx-2 transition-colors',
                      !isCancelled && currentStepIndex > idx ? 'bg-emerald-500' : 'bg-slate-200',
                    )}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
