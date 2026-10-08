import React, { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Star,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Search,
  Trash2,
  Send,
  X,
  Loader2,
} from 'lucide-react';
import {
  useAdminReviewsQuery,
  useAdminReviewCountersQuery,
  useUpdateReviewStatusMutation,
  useToggleFeaturedReviewMutation,
  useAdminReplyMutation,
  useDeleteReviewMutation,
} from '@/hooks/queries/useReviewsQuery';
import type { ReviewStatus, TourReviewItem } from '@/types/review';
import { AdminEmptyState } from '@/components/admin/common';

export const AdminReviewsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ReviewStatus>('PENDING');
  const [search, setSearch] = useState('');
  const [replyModalReview, setReplyModalReview] = useState<TourReviewItem | null>(null);
  const [replyText, setReplyText] = useState('');

  const { data: counters } = useAdminReviewCountersQuery();
  const { data, isLoading } = useAdminReviewsQuery({
    status: activeTab,
    search: search.trim() || undefined,
  });

  const { mutate: updateStatus, isPending: isUpdating } = useUpdateReviewStatusMutation();
  const { mutate: toggleFeatured } = useToggleFeaturedReviewMutation();
  const { mutate: submitReply, isPending: isReplying } = useAdminReplyMutation();
  const { mutate: deleteReview } = useDeleteReviewMutation();

  const reviews = data?.items || [];

  const handleOpenReplyModal = (rev: TourReviewItem) => {
    setReplyModalReview(rev);
    setReplyText(rev.adminReply || '');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyModalReview || !replyText.trim()) return;

    submitReply(
      { id: replyModalReview.id, reply: replyText.trim() },
      {
        onSuccess: () => {
          setReplyModalReview(null);
          setReplyText('');
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#8069BF]/15 text-[#8069BF]">
              <Star className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-[#1F1B26] font-outfit">
              Guest Reviews & Moderation Portal
            </h2>
          </div>
          <p className="text-xs text-[#79767D]">
            Audit guest submissions, verify booking references, publish live tour feedback, and spotlight top testimonials.
          </p>
        </div>
      </div>

      {/* Moderation Status Tabs & Counters */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          {
            key: 'PENDING',
            label: 'Pending Moderation',
            count: counters?.pendingCount || 0,
            color: 'text-amber-700 bg-amber-50 border border-amber-200',
          },
          {
            key: 'APPROVED',
            label: 'Approved & Live',
            count: counters?.approvedCount || 0,
            color: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
          },
          {
            key: 'REJECTED',
            label: 'Rejected / Spam',
            count: counters?.rejectedCount || 0,
            color: 'text-rose-600 bg-rose-50 border border-rose-200',
          },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key as ReviewStatus)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeTab === tab.key
                ? 'bg-[#1F1B26] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                activeTab === tab.key ? 'bg-white/20 text-white' : tab.color
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by reviewer name, title, or booking reference..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:ring-2 focus:ring-[#8069bf] outline-none"
        />
      </div>

      {/* Reviews Moderation List */}
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="p-5 sm:p-6 rounded-2xl bg-white border border-[#ece6d9] shadow-xs space-y-4 hover:border-slate-300 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#8069bf]/15 text-[#6752A5] font-extrabold text-sm flex items-center justify-center shrink-0">
                  {rev.authorName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#1F1B26]">{rev.authorName}</span>
                    {rev.isVerified ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verified Booking ({rev.bookingRef || 'Linked'})</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Unverified Guest</span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {rev.authorCountry || 'Global'} · Tour ID: #{rev.tourId}
                  </span>
                </div>
              </div>

              {/* Star Rating Badge */}
              <div className="flex items-center gap-1 bg-[#faf8f5] px-3 py-1 rounded-xl border border-slate-200 self-start sm:self-auto">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < rev.rating ? 'text-[#C9A74D] fill-[#C9A74D]' : 'text-slate-200'
                    }`}
                  />
                ))}
                <span className="text-xs font-bold text-slate-700 ml-1">{rev.rating}.0</span>
              </div>
            </div>

            {/* Review Content */}
            <div className="space-y-1.5">
              {rev.title && (
                <h4 className="font-bold text-sm text-[#1F1B26]">{rev.title}</h4>
              )}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light whitespace-pre-line">
                "{rev.comment}"
              </p>
            </div>

            {/* Attached User Photos */}
            {rev.images && rev.images.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pt-1">
                {rev.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt=""
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ))}
              </div>
            )}

            {/* Official Operator Response if exists */}
            {rev.adminReply && (
              <div className="p-3 rounded-xl bg-[#faf8f5] border border-[#8069bf]/20 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#8069bf]">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Official Tour Operator Response:</span>
                </div>
                <p className="text-xs text-slate-600 italic">"{rev.adminReply}"</p>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-400 font-medium">
                Submitted on {new Date(rev.createdAt).toLocaleDateString()}
              </span>

              <div className="flex items-center gap-2">
                {/* Official Response Button */}
                <button
                  type="button"
                  onClick={() => handleOpenReplyModal(rev)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#8069bf]" />
                  <span>{rev.adminReply ? 'Edit Response' : 'Official Reply'}</span>
                </button>

                {activeTab === 'PENDING' && (
                  <>
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() => updateStatus({ id: rev.id, status: 'APPROVED' })}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Approve & Publish</span>
                    </button>
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() => updateStatus({ id: rev.id, status: 'REJECTED' })}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 text-rose-600 font-bold hover:bg-rose-100 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </>
                )}

                {activeTab === 'APPROVED' && (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleFeatured({ id: rev.id, isFeatured: !rev.isFeatured })}
                      className={`px-3.5 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                        rev.isFeatured
                          ? 'bg-[#C9A74D] text-white shadow-xs'
                          : 'bg-[#faf8f5] border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{rev.isFeatured ? '★ Featured on Home' : 'Feature on Home'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus({ id: rev.id, status: 'REJECTED' })}
                      className="px-3 py-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    >
                      Unpublish
                    </button>
                  </>
                )}

                {activeTab === 'REJECTED' && (
                  <button
                    type="button"
                    onClick={() => updateStatus({ id: rev.id, status: 'APPROVED' })}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition cursor-pointer"
                  >
                    Restore & Approve
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to permanently delete this review?')) {
                      deleteReview(rev.id);
                    }
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                  title="Delete Review"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {!isLoading && reviews.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs">
            <AdminEmptyState
              icon={MessageCircle}
              title="No guest reviews found"
              description={
                search
                  ? `No reviews match your search "${search}" under ${activeTab.toLowerCase()} status.`
                  : `There are currently no reviews in ${activeTab.toLowerCase()} status.`
              }
              onClearFilters={search ? () => setSearch('') : undefined}
              clearFiltersLabel="Clear Search"
            />
          </div>
        )}
      </div>

      {/* Official Admin Reply Modal */}
      {replyModalReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
            <button
              onClick={() => setReplyModalReview(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8069bf]">
                Official Tour Operator Response
              </span>
              <h3 className="text-lg font-bold text-[#1F1B26]">
                Replying to {replyModalReview.authorName}
              </h3>
              <p className="text-xs text-slate-500 italic">"{replyModalReview.comment}"</p>
            </div>

            <form onSubmit={handleSendReply} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Public Response Text *
                </label>
                <textarea
                  required
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Thank you for joining us on this tour! We are delighted to hear you enjoyed the tea valley journey..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#8069bf] outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReplyModalReview(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isReplying}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#8069bf] text-white hover:bg-[#6752A5] transition shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isReplying ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>Publish Response</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
