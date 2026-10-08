import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { useCurrency } from '@/hooks/useCurrency';
import { buildAdminTourEditPath, buildTourDetailPath } from '@/routes/routePaths';
import {
  Edit3,
  Copy,
  Trash2,
  ExternalLink,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle,
  EyeOff,
  MoreVertical,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';

import type { TourSummary } from '@/types/tour';
import type { Destination } from '@/types/destination';

export type TourAdminItem = TourSummary;

interface TourAdminTableProps {
  tours: TourAdminItem[];
  isLoading?: boolean;
  page?: number;
  totalPages?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  onTogglePublish: (tour: TourAdminItem) => void;
  onToggleFeatured?: (tour: TourAdminItem) => void;
  onDuplicate?: (tour: TourAdminItem) => void;
  onDeleteRequest: (tour: TourAdminItem) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  cultural: 'bg-amber-100 text-amber-800 border-amber-300',
  wildlife: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  adventure: 'bg-orange-100 text-orange-800 border-orange-300',
  beach: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  luxury: 'bg-purple-100 text-purple-800 border-purple-300',
  honeymoon: 'bg-rose-100 text-rose-800 border-rose-300',
  family: 'bg-blue-100 text-blue-800 border-blue-300',
  STANDARD: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  PACKAGE: 'bg-purple-100 text-purple-800 border-purple-300',
};

export const TourAdminTable: React.FC<TourAdminTableProps> = ({
  tours,
  isLoading,
  page = 1,
  totalPages = 1,
  total = 0,
  onPageChange,
  onTogglePublish,
  onToggleFeatured,
  onDuplicate,
  onDeleteRequest,
}) => {
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#8069BF] mx-auto" />
        <p className="text-xs font-bold text-slate-600">Loading tour packages from database...</p>
      </div>
    );
  }

  if (tours.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-2xl">
          🧭
        </div>
        <div>
          <h3 className="text-base font-bold text-[#1F1B26]">No Tour Packages Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            No tour packages match your active search or filter criteria. Try clearing filters or
            create a new package.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
      {/* Desktop / Tablet Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-5">Tour Package</th>
              <th className="py-3.5 px-4">Category & Badges</th>
              <th className="py-3.5 px-4">Duration & Circuit</th>
              <th className="py-3.5 px-4">Price / Pax</th>
              <th className="py-3.5 px-4 text-center">Visibility</th>
              <th className="py-3.5 px-4 text-center">Featured</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {tours.map((tour) => {
              const isPublished = tour.status === 'PUBLISHED';
              const isFeatured = tour.isFeatured;
              const nights =
                tour.durationNights || (tour.durationDays > 1 ? tour.durationDays - 1 : 1);
              const price = tour.basePrice ? Number(tour.basePrice) : 0;
              const img = tour.imageUrl || sigiriyaImg;
              const cat = tour.tourType || 'STANDARD';
              const catLabel = tour.tourType || 'Standard Tour';

              // Format destination list
              const destText = Array.isArray(tour.destinations)
                ? tour.destinations
                    .map((d: Destination | string) => (typeof d === 'string' ? d : d.name))
                    .join(' → ')
                : tour.destination?.name || '';

              return (
                <tr
                  key={tour.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* Package Info */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3.5">
                      <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 shadow-2xs">
                        <img
                          src={img}
                          alt={tour.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 max-w-xs">
                        <Link
                          to={buildAdminTourEditPath(tour.id)}
                          className="font-bold text-slate-900 hover:text-[#8069BF] transition line-clamp-1 text-sm font-outfit"
                        >
                          {tour.title}
                        </Link>
                        {tour.description && (
                          <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {tour.description}
                          </div>
                        )}
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          ID: {tour.id}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Category & Badge */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border capitalize ${
                          CATEGORY_COLORS[cat] || 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        {catLabel}
                      </span>
                    </div>
                  </td>

                  {/* Duration & Circuit */}
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1 text-slate-800 font-bold text-xs bg-slate-100 px-2 py-0.5 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-[#8069BF]" />
                        <span>
                          {tour.durationDays} Days / {nights} Nights
                        </span>
                      </div>
                      {destText && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 line-clamp-1 max-w-[200px]">
                          <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                          <span className="truncate">{destText}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Price */}
                  <td className="py-4 px-4">
                    <div className="space-y-0.5">
                      <div className="font-extrabold text-sm text-[#1F1B26] font-outfit">
                        {formatPrice(price)}
                      </div>
                      <div className="text-[10px] text-slate-500 font-semibold">
                        (${price} USD)
                      </div>
                    </div>
                  </td>

                  {/* Visibility Publish Toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onTogglePublish(tour)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer shadow-2xs ${
                        isPublished
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100'
                      }`}
                      title={
                        isPublished
                          ? 'Click to unpublish (hide from guests)'
                          : 'Click to publish live'
                      }
                    >
                      {isPublished ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Published</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-amber-600" />
                          <span>Draft</span>
                        </>
                      )}
                    </button>
                  </td>

                  {/* Featured Spotlight */}
                  <td className="py-4 px-4 text-center">
                    {isFeatured ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C9A74D]/15 text-[#8F7226] border border-[#C9A74D]/40 text-[10px] font-bold">
                        <Sparkles className="w-3 h-3 fill-[#C9A74D] text-[#C9A74D]" />
                        Featured
                      </span>
                    ) : (
                      <span className="text-slate-400 text-xs">—</span>
                    )}
                  </td>

                  {/* Actions Dropdown */}
                  <td className="py-4 px-5 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center h-8 w-8 p-0 rounded-lg hover:bg-slate-100 text-slate-500 transition cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-2xl p-1 shadow-xl">
                        <DropdownMenuItem
                          onClick={() => navigate(buildAdminTourEditPath(tour.id))}
                          className="gap-2 text-xs font-semibold cursor-pointer rounded-xl"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-indigo-600" />
                          Edit Package & Itinerary
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => window.open(buildTourDetailPath(tour.slug || tour.id), '_blank')}
                          className="gap-2 text-xs font-semibold cursor-pointer rounded-xl"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                          View Public Page
                        </DropdownMenuItem>

                        {onToggleFeatured && (
                          <DropdownMenuItem
                            onClick={() => onToggleFeatured(tour)}
                            className="gap-2 text-xs font-semibold cursor-pointer rounded-xl"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#C9A74D]" />
                            {isFeatured ? 'Remove from Featured' : 'Set as Featured'}
                          </DropdownMenuItem>
                        )}

                        {onDuplicate && (
                          <DropdownMenuItem
                            onClick={() => onDuplicate(tour)}
                            className="gap-2 text-xs font-semibold cursor-pointer rounded-xl"
                          >
                            <Copy className="w-3.5 h-3.5 text-emerald-600" />
                            Duplicate to Draft
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuSeparator className="my-1" />

                        <DropdownMenuItem
                          onClick={() => onDeleteRequest(tour)}
                          className="gap-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer rounded-xl"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete Package
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/50">
          <span className="text-xs text-slate-500 font-medium">
            Showing page <strong className="text-slate-900">{page}</strong> of{' '}
            <strong className="text-slate-900">{totalPages}</strong> ({total} total tours)
          </span>

          <div className="flex items-center gap-1.5">
            <AdminButton
              variant="outline"
              size="sm"
              icon={<ChevronLeft className="w-3.5 h-3.5" />}
              onClick={() => onPageChange?.(Math.max(1, page - 1))}
              disabled={page <= 1}
              className="rounded-xl text-xs h-8 px-2.5"
            >
              Previous
            </AdminButton>
            <AdminButton
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(Math.min(totalPages, page + 1))}
              disabled={page >= totalPages}
              className="rounded-xl text-xs h-8 px-2.5"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </AdminButton>
          </div>
        </div>
      )}
    </div>
  );
};
