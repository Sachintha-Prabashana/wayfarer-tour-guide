import React, { useState } from 'react'
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'
import type { TourFAQ } from '@/data/toursData'

interface TourFAQSectionProps {
  faqs: TourFAQ[]
}

export const TourFAQSection: React.FC<TourFAQSectionProps> = ({ faqs }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  if (!faqs || faqs.length === 0) return null

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#ece6d9] shadow-xs">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8069bf]">
          <HelpCircle className="w-4 h-4 text-[#8069bf]" />
          <span>ESSENTIAL TRAVEL GUIDANCE</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx

          return (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/80 bg-[#faf8f5] overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[#1F1B26] hover:text-[#8069bf] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#8069bf] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="p-4 sm:p-5 pt-0 border-t border-slate-200/60 text-xs sm:text-sm text-slate-600 font-light leading-relaxed animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
