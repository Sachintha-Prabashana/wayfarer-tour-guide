import React, { useState } from 'react';
import { X, Star, Loader2, ImagePlus, ShieldCheck } from 'lucide-react';
import { useSubmitReviewMutation } from '@/hooks/queries/useReviewsQuery';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourId: number | string;
  tourTitle: string;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  isOpen,
  onClose,
  tourId,
  tourTitle,
}) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [authorCountry, setAuthorCountry] = useState('Sri Lanka');
  const [bookingRef, setBookingRef] = useState('');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [images, setImages] = useState<File[]>([]);

  const { mutate: submitReview, isPending } = useSubmitReviewMutation(tourId);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !title.trim() || !comment.trim()) return;

    submitReview(
      {
        tourId,
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim() || undefined,
        authorCountry: authorCountry.trim() || undefined,
        bookingRef: bookingRef.trim() || undefined,
        rating,
        title: title.trim(),
        comment: comment.trim(),
        images,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1 mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7a591e]">
            Verified Guest Feedback
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#1F1B26]">Rate Your Journey</h3>
          <p className="text-xs text-slate-500 truncate">{tourTitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Star Rating Selection */}
          <div className="flex flex-col items-center justify-center p-4 bg-[#faf7fc] rounded-2xl border border-[#ede7f6] space-y-2">
            <span className="text-xs font-bold text-slate-700">How was your overall experience?</span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 cursor-pointer transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                      (hoverRating || rating) >= star
                        ? 'text-[#ca9e48] fill-[#ca9e48]'
                        : 'text-slate-200'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-[#7a591e]">
              {rating === 5
                ? '5.0 - Exceptional Journey'
                : rating === 4
                  ? '4.0 - Wonderful Experience'
                  : rating === 3
                    ? '3.0 - Good / Satisfactory'
                    : rating === 2
                      ? '2.0 - Room for Improvement'
                      : '1.0 - Needs Attention'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Eleanor Vance"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Country / Nationality</label>
              <input
                type="text"
                value={authorCountry}
                onChange={(e) => setAuthorCountry(e.target.value)}
                placeholder="e.g. United Kingdom"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Email (Private)</label>
              <input
                type="email"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1 mb-1">
                <span>Booking Reference</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </label>
              <input
                type="text"
                value={bookingRef}
                onChange={(e) => setBookingRef(e.target.value)}
                placeholder="e.g. WF-2026-0001"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-emerald-500 outline-none uppercase font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Headline / Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Impeccable chauffeur service & mesmerizing tea valleys"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Your Detailed Review *</label>
            <textarea
              required
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell other travelers about the vehicle condition, guide expertise, scenic highlights, and pacing..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none resize-none"
            />
          </div>

          {/* Photo Attachment */}
          <div>
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 mb-1">
              <ImagePlus className="w-3.5 h-3.5 text-[#ca9e48]" />
              <span>Attach Experience Photos (Max 5)</span>
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setImages(Array.from(e.target.files || []).slice(0, 5))}
              className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#faf6eb] file:text-[#7a591e] hover:file:bg-[#f0e6cf] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#ede7f6]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] transition shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Submit Review</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
