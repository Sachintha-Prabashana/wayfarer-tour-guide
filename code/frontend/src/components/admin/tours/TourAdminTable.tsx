import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { TourPackage } from '@/types/tour';
import { Button } from '@/components/ui/Button';
import { useCurrency } from '@/hooks/useCurrency';
import { buildAdminTourEditPath, buildTourDetailPath } from '@/routes/routePaths';
import {
  Edit3,
  Copy,
  Trash2,
  ExternalLink,
  Sparkles,
  MapPin,
  Car,
  Clock,
  CheckCircle,
  EyeOff,
  MoreVertical,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';

interface TourAdminTableProps {
  tours: TourPackage[];
  onTogglePublish: (tour: TourPackage) => void;
  onToggleFeatured: (tour: TourPackage) => void;
  onDuplicate: (tour: TourPackage) => void;
  onDeleteRequest: (tour: TourPackage) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  cultural: 'bg-amber-100 text-amber-800 border-amber-300',
  wildlife: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  adventure: 'bg-orange-100 text-orange-800 border-orange-300',
  beach: 'bg-cyan-100 text-cyan-800 border-cyan-300',
  luxury: 'bg-purple-100 text-purple-800 border-purple-300',
  honeymoon: 'bg-rose-100 text-rose-800 border-rose-300',
  family: 'bg-blue-100 text-blue-800 border-blue-300',
};

export const TourAdminTable: React.FC<TourAdminTableProps> = ({
  tours,
  onTogglePublish,
  onToggleFeatured,
  onDuplicate,
  onDeleteRequest,
}) => {
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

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
              const isPublished = tour.isPublished !== false;
              const nights =
                tour.durationNights || (tour.durationDays > 1 ? tour.durationDays - 1 : 1);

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
                          src={tour.image}
                          alt={tour.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {tour.badge && (
                          <span className="absolute top-1 left-1 px-1 py-0.2 rounded-xs bg-[#C9A74D] text-[#1F1B26] text-[8px] font-black uppercase tracking-tighter">
                            {tour.badge}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 max-w-xs">
                        <Link
                          to={buildAdminTourEditPath(tour.id)}
                          className="font-bold text-slate-900 hover:text-[#8069BF] transition line-clamp-1 text-sm font-outfit"
                        >
                          {tour.title}
                        </Link>
                        <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {tour.subtitle || tour.overview}
                        </div>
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
                          CATEGORY_COLORS[tour.category] ||
                          'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        {tour.categoryLabel || tour.category}
                      </span>
                      {tour.supportedVehicles && tour.supportedVehicles.length > 0 && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-500">
                          <Car className="w-3 h-3 text-slate-400" />
                          <span>{tour.supportedVehicles.join(', ')}</span>
                        </div>
                      )}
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
                      {tour.destinations && tour.destinations.length > 0 && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 line-clamp-1 max-w-[200px]">
                          <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                          <span className="truncate">{tour.destinations.join(' → ')}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Price */}
                  <td className="py-4 px-4">
                    <div className="space-y-0.5">
                      <div className="font-extrabold text-sm text-[#1F1B26] font-outfit">
                        {formatPrice(tour.priceUSD)}
                      </div>
                      <div className="text-[10px] text-slate-500 font-semibold">
                        (${tour.priceUSD} USD)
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

                  {/* Featured Spotlight Toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onToggleFeatured(tour)}
                      className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                        tour.featured
                          ? 'bg-[#C9A74D]/15 text-[#A68832] border-[#C9A74D]/40 hover:bg-[#C9A74D]/25'
                          : 'bg-slate-50 text-slate-300 border-slate-200 hover:text-slate-500 hover:bg-slate-100'
                      }`}
                      title={
                        tour.featured
                          ? 'Featured on Home/Spotlight'
                          : 'Click to spotlight as Signature Tour'
                      }
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(buildAdminTourEditPath(tour.id))}
                        className="h-8 w-8 p-0 text-slate-600 hover:text-[#8069BF] hover:bg-[#8069BF]/10 rounded-lg"
                        title="Edit Package"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-slate-500 hover:text-slate-800 rounded-lg"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="w-44 text-xs font-semibold rounded-2xl p-1.5 shadow-xl"
                        >
                          <DropdownMenuItem
                            onClick={() => navigate(buildAdminTourEditPath(tour.id))}
                            className="flex items-center gap-2 cursor-pointer py-2 rounded-xl"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#8069BF]" />
                            <span>Edit Full Details</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => window.open(buildTourDetailPath(tour.id), '_blank')}
                            className="flex items-center gap-2 cursor-pointer py-2 rounded-xl"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                            <span>Preview Guest View</span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onClick={() => onDuplicate(tour)}
                            className="flex items-center gap-2 cursor-pointer py-2 rounded-xl"
                          >
                            <Copy className="w-3.5 h-3.5 text-slate-600" />
                            <span>Duplicate / Clone</span>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="my-1" />

                          <DropdownMenuItem
                            onClick={() => onDeleteRequest(tour)}
                            className="flex items-center gap-2 cursor-pointer py-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                            <span>Delete Package</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="block lg:hidden divide-y divide-slate-100">
        {tours.map((tour) => {
          const isPublished = tour.isPublished !== false;
          const nights = tour.durationNights || (tour.durationDays > 1 ? tour.durationDays - 1 : 1);

          return (
            <div key={tour.id} className="p-4 space-y-3">
              <div className="flex gap-3">
                <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                  <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
                  {tour.badge && (
                    <span className="absolute top-1 left-1 px-1 py-0.2 rounded-xs bg-[#C9A74D] text-[#1F1B26] text-[8px] font-black uppercase">
                      {tour.badge}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`inline-block px-2 py-0.2 rounded-full text-[9px] font-bold border capitalize ${
                        CATEGORY_COLORS[tour.category] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {tour.category}
                    </span>
                    <span className="font-extrabold text-sm text-[#1F1B26] font-outfit">
                      {formatPrice(tour.priceUSD)}
                    </span>
                  </div>

                  <Link
                    to={buildAdminTourEditPath(tour.id)}
                    className="font-bold text-slate-900 text-sm line-clamp-1 font-outfit"
                  >
                    {tour.title}
                  </Link>

                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8069BF]" />
                    <span>
                      {tour.durationDays}D / {nights}N
                    </span>
                    <span className="text-slate-300">•</span>
                    <MapPin className="w-3 h-3 text-amber-500" />
                    <span className="truncate">{tour.destinations?.slice(0, 3).join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Status and Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onTogglePublish(tour)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      isPublished
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-amber-50 text-amber-700 border-amber-300'
                    }`}
                  >
                    {isPublished ? '🟢 Published' : '🟡 Draft'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFeatured(tour)}
                    className={`p-1 rounded-lg border ${
                      tour.featured
                        ? 'bg-[#C9A74D]/20 text-[#A68832] border-[#C9A74D]/50'
                        : 'text-slate-300 border-slate-200'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(buildAdminTourEditPath(tour.id))}
                    className="h-7 text-xs font-semibold px-2.5 rounded-lg text-[#8069BF] border-[#8069BF]/30"
                  >
                    <Edit3 className="w-3 h-3 mr-1" />
                    Edit
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteRequest(tour)}
                    className="h-7 w-7 p-0 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
