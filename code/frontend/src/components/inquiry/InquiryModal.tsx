import React from 'react'
import { X, MessageCircleQuestion } from 'lucide-react'
import { InquiryForm } from './InquiryForm'

interface InquiryModalProps {
  isOpen: boolean
  onClose: () => void
  tourId?: string
  tourTitle?: string
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  tourId,
  tourTitle,
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200">
        
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition z-10 cursor-pointer"
          aria-label="Close Inquiry Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-100 text-[#8069bf]">
            <MessageCircleQuestion className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1b3829]">Ask a Specialist</h3>
            <p className="text-xs text-slate-500">Quick inquiry regarding tour itinerary or private chauffeur transfers</p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          <InquiryForm
            defaultTourId={tourId}
            defaultTourTitle={tourTitle}
            isModalContent={true}
          />
        </div>

      </div>
    </div>
  )
}
