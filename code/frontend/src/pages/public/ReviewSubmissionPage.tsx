import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  ImagePlus,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  Compass,
  Car,
  HeartHandshake,
  DollarSign,
  X,
} from 'lucide-react';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { SeoHead } from '@/components/common/SeoHead';
import { usePublicToursQuery } from '@/hooks/queries/useToursQuery';
import { useSubmitReviewMutation } from '@/hooks/queries/useReviewsQuery';
import type { TourSummary } from '@/types/tour';

export const ReviewSubmissionPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initialBookingRef = searchParams.get('bookingRef') || searchParams.get('ref') || '';
  const initialTourId = searchParams.get('tourId') || '';

  const { data: toursData, isLoading: isToursLoading } = usePublicToursQuery({ limit: 50 });
  const tours: TourSummary[] = toursData?.data || [];

  // Form State
  const [userSelectedTourId, setUserSelectedTourId] = useState<string>(initialTourId);
  const [bookingRef, setBookingRef] = useState<string>(initialBookingRef);
  const [authorName, setAuthorName] = useState<string>('');
  const [authorEmail, setAuthorEmail] = useState<string>('');
  const [authorCountry, setAuthorCountry] = useState<string>('Sri Lanka');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);

  // Sub-ratings
  const [guideService, setGuideService] = useState<number>(5);
  const [vehicleComfort, setVehicleComfort] = useState<number>(5);
  const [itineraryPacing, setItineraryPacing] = useState<number>(5);
  const [valueForMoney, setValueForMoney] = useState<number>(5);

  const [title, setTitle] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Derive active selectedTourId (user selection / URL query param > first available loaded tour)
  const selectedTourId = userSelectedTourId || (tours.length > 0 ? String(tours[0].id) : '');

  const { mutate: submitReview, isPending } = useSubmitReviewMutation(selectedTourId || 1);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files).slice(0, 5 - images.length);
    const newImages = [...images, ...selectedFiles];
    setImages(newImages);

    const newPreviews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviewUrls((prev) => [...prev, ...newPreviews]);
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTourId || !authorName.trim() || !title.trim() || !comment.trim()) return;

    submitReview(
      {
        tourId: selectedTourId,
        bookingRef: bookingRef.trim() || undefined,
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim() || undefined,
        authorCountry: authorCountry.trim() || undefined,
        rating,
        title: title.trim(),
        comment: comment.trim(),
        images,
        subRatings: {
          guideService,
          vehicleComfort,
          itineraryPacing,
          valueForMoney,
        },
      },
      {
        onSuccess: () => {
          setIsSubmitted(true);
        },
      },
    );
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#faf7fc] text-[#1c1924] min-h-screen py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-xl w-full text-center space-y-6 shadow-xl border border-[#ede7f6]">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#7a591e]">
              Feedback Received
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1924]">
              Thank You for Sharing Your Experience!
            </h1>
            <p className="text-xs sm:text-sm text-[#5d586c] leading-relaxed">
              Your verified review and traveler insights help future explorers discover the magic of Sri Lanka. Our team has received your submission.
            </p>
          </div>

          {bookingRef && (
            <div className="p-4 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] inline-flex items-center gap-2 text-xs font-semibold text-[#1c1924]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Booking Reference: <strong className="font-mono">{bookingRef}</strong></span>
            </div>
          )}

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to={PUBLIC_ROUTES.HOME}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-extrabold transition shadow-md"
            >
              Return to Home
            </Link>
            <Link
              to={PUBLIC_ROUTES.TOURS}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#faf7fc] hover:bg-white text-[#1c1924] border border-[#ede7f6] text-xs font-bold transition"
            >
              Explore More Tours
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#faf7fc] text-[#1c1924] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title="Submit Verified Guest Review | Ceylon Wayfarer"
        description="Share your verified feedback from your completed Sri Lanka private chauffeur tour or custom itinerary."
        canonicalUrl="/reviews"
      />

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Back navigation & Page Header */}
        <div className="space-y-4">
          <Link
            to={PUBLIC_ROUTES.HOME}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7a591e] hover:text-[#1c1924] transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf6eb] border border-[#f0e6cf] text-[11px] font-extrabold uppercase tracking-widest text-[#7a591e] mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>VERIFIED GUEST POST-TOUR REVIEW</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#17151e] tracking-tight">
                Share Your Ceylon Story
              </h1>
              <p className="text-xs sm:text-sm text-[#5d586c] mt-1">
                Completed your private chauffeured journey? Let us know how our guide, vehicle, and itinerary made your trip unforgettable.
              </p>
            </div>
          </div>
        </div>

        {/* Main Review Form Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#ede7f6] shadow-xl space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tour & Booking Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-[#ede7f6]">
              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1.5">
                  Select Completed Tour / Itinerary *
                </label>
                {isToursLoading ? (
                  <div className="h-10 bg-slate-100 rounded-xl animate-pulse" />
                ) : (
                  <select
                    required
                    value={selectedTourId}
                    onChange={(e) => setUserSelectedTourId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs font-medium focus:ring-2 focus:ring-[#ca9e48] outline-none"
                  >
                    {tours.map((tour) => (
                      <option key={tour.id} value={tour.id}>
                        {tour.title}
                      </option>
                    ))}
                    <option value="custom">Custom Tailored Private Journey</option>
                  </select>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-[#1c1924] flex items-center justify-between mb-1.5">
                  <span>Booking Reference / Token</span>
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Link
                  </span>
                </label>
                <input
                  type="text"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g. WF-2026-0001"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs font-mono uppercase focus:ring-2 focus:ring-[#ca9e48] outline-none"
                />
              </div>
            </div>

            {/* Overall Rating Section */}
            <div className="p-6 rounded-2xl bg-[#faf7fc] border border-[#ede7f6] flex flex-col items-center justify-center space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7a591e]">
                Overall Trip Experience *
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1.5 cursor-pointer transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-8 h-8 sm:w-10 sm:h-10 transition-colors ${
                        (hoverRating || rating) >= star
                          ? 'text-[#ca9e48] fill-[#ca9e48]'
                          : 'text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-extrabold text-[#1c1924] bg-white px-3.5 py-1 rounded-full border border-[#ede7f6] shadow-xs">
                {rating === 5
                  ? '5.0 ★ Exceptional Journey'
                  : rating === 4
                    ? '4.0 ★ Wonderful Experience'
                    : rating === 3
                      ? '3.0 ★ Good / Satisfactory'
                      : rating === 2
                        ? '2.0 ★ Room for Improvement'
                        : '1.0 ★ Needs Attention'}
              </span>
            </div>

            {/* Sub-Category Ratings Grid */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7a591e] block">
                Detailed Category Ratings
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Guide Service */}
                <div className="p-3.5 rounded-xl bg-[#faf7fc] border border-[#ede7f6] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-[#ca9e48]" />
                    <span className="text-xs font-bold text-[#1c1924]">Chauffeur & Guide</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setGuideService(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            guideService >= s ? 'text-[#ca9e48] fill-[#ca9e48]' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vehicle Comfort */}
                <div className="p-3.5 rounded-xl bg-[#faf7fc] border border-[#ede7f6] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-[#ca9e48]" />
                    <span className="text-xs font-bold text-[#1c1924]">Vehicle & Comfort</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setVehicleComfort(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            vehicleComfort >= s ? 'text-[#ca9e48] fill-[#ca9e48]' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Itinerary Pacing */}
                <div className="p-3.5 rounded-xl bg-[#faf7fc] border border-[#ede7f6] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#ca9e48]" />
                    <span className="text-xs font-bold text-[#1c1924]">Itinerary & Pacing</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setItineraryPacing(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            itineraryPacing >= s ? 'text-[#ca9e48] fill-[#ca9e48]' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Value for Money */}
                <div className="p-3.5 rounded-xl bg-[#faf7fc] border border-[#ede7f6] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#ca9e48]" />
                    <span className="text-xs font-bold text-[#1c1924]">Value for Money</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setValueForMoney(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            valueForMoney >= s ? 'text-[#ca9e48] fill-[#ca9e48]' : 'text-slate-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Author Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1">Your Full Name *</label>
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
                <label className="text-xs font-bold text-[#1c1924] block mb-1">Email Address</label>
                <input
                  type="email"
                  value={authorEmail}
                  onChange={(e) => setAuthorEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1">Country of Origin</label>
                <input
                  type="text"
                  value={authorCountry}
                  onChange={(e) => setAuthorCountry(e.target.value)}
                  placeholder="e.g. United Kingdom"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none"
                />
              </div>
            </div>

            {/* Review Headline & Body */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1">
                  Review Headline / Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Impeccable chauffeur service & mesmerizing tea valleys in Ella"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#1c1924] block mb-1">
                  Detailed Trip Story & Feedback *
                </label>
                <textarea
                  required
                  rows={5}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe your tour highlights, the vehicle condition, punctuality of your chauffeur, hotel stays, and advice for other travelers..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#ede7f6] bg-[#faf7fc] text-xs focus:ring-2 focus:ring-[#ca9e48] outline-none resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* Experience Photos Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1c1924] flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4 text-[#ca9e48]" />
                <span>Attach Experience Photos (Max 5)</span>
              </label>

              <div className="flex flex-wrap items-center gap-3">
                {previewUrls.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative w-20 h-20 rounded-2xl overflow-hidden border border-[#ede7f6] bg-slate-100 group"
                  >
                    <img src={url} alt="Uploaded preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/60 text-white hover:bg-black transition cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {images.length < 5 && (
                  <label className="w-20 h-20 rounded-2xl border-2 border-dashed border-[#ede7f6] hover:border-[#ca9e48] bg-[#faf7fc] hover:bg-white flex flex-col items-center justify-center cursor-pointer transition">
                    <ImagePlus className="w-5 h-5 text-[#7a591e]" />
                    <span className="text-[10px] font-bold text-[#7a591e] mt-1">+ Photo</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Submission Actions */}
            <div className="pt-6 border-t border-[#ede7f6] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#5d586c]">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Verified review queued for authentic publication.</span>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#ca9e48] hover:bg-[#b88f3a] text-[#1c1924] text-xs font-extrabold shadow-lg shadow-[#ca9e48]/20 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Submit Verified Review</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmissionPage;
