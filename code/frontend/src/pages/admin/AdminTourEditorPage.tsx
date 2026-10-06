import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import {
  useAdminTourDetailQuery,
  useCreateTourMutation,
  useUpdateTourMutation,
} from '@/hooks/queries/useToursQuery';
import type { TourPackageFormData, CreateTourInput, AdminTourDetail } from '@/types/tour';
import { GeneralPricingForm } from '@/components/admin/tours/editor/GeneralPricingForm';
import { MediaGalleryManager } from '@/components/admin/tours/editor/MediaGalleryManager';
import { ItineraryBuilder } from '@/components/admin/tours/editor/ItineraryBuilder';
import { DestinationsVehiclesLinker } from '@/components/admin/tours/editor/DestinationsVehiclesLinker';
import { InclusionsExclusionsEditor } from '@/components/admin/tours/editor/InclusionsExclusionsEditor';
import { TourLivePreviewModal } from '@/components/admin/tours/editor/TourLivePreviewModal';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  Save,
  Eye,
  Tag,
  Image as ImageIcon,
  CalendarDays,
  MapPin,
  ListCheck,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { createTourSchema } from '@/validations/tour.schema';

type EditorTab = 'general' | 'media' | 'itinerary' | 'destinations' | 'inclusions';

const DEFAULT_FORM_DATA: TourPackageFormData = {
  title: '',
  subtitle: '',
  tourType: 'STANDARD',
  category: 'cultural',
  categoryLabel: 'Cultural & Heritage',
  badge: '',
  destinations: [],
  destinationIds: [],
  supportedVehicles: ['Sedan', 'SUV', 'Van'],
  durationDays: undefined,
  durationNights: undefined,
  priceUSD: undefined,
  basePrice: undefined,
  rating: undefined,
  reviewsCount: 0,
  featured: false,
  isFeatured: false,
  isPublished: true,
  status: 'DRAFT',
  image: '',
  imageUrl: '',
  galleryImages: [],
  overview: '',
  description: '',
  highlights: [],
  included: [],
  inclusions: [],
  excluded: [],
  exclusions: [],
  itinerary: [
    {
      day: 1,
      title: 'Day 1: Arrival & Welcome',
      description: 'Meet and greet at airport and scenic transfer to hotel.',
      meals: ['Dinner'],
      activities: ['Airport VIP Welcome'],
      accommodation: 'Luxury Hotel / Resort',
    },
  ],
};

const mapTourDetailToFormData = (tourDetail: AdminTourDetail): TourPackageFormData => ({
  ...DEFAULT_FORM_DATA,
  id: tourDetail.id,
  title: tourDetail.title,
  slug: tourDetail.slug,
  tourType: tourDetail.tourType,
  priceUSD: tourDetail.basePrice !== null && tourDetail.basePrice !== undefined ? Number(tourDetail.basePrice) : undefined,
  basePrice: tourDetail.basePrice !== null && tourDetail.basePrice !== undefined ? Number(tourDetail.basePrice) : undefined,
  durationDays: tourDetail.durationDays,
  durationNights: tourDetail.durationNights,
  overview: tourDetail.description || '',
  description: tourDetail.description || '',
  image: tourDetail.imageUrl || '',
  imageUrl: tourDetail.imageUrl || '',
  galleryImages: tourDetail.images || [],
  images: tourDetail.images || [],
  itinerary: tourDetail.itinerary || [],
  included: tourDetail.inclusions || [],
  inclusions: tourDetail.inclusions || [],
  excluded: tourDetail.exclusions || [],
  exclusions: tourDetail.exclusions || [],
  status: tourDetail.status,
  isPublished: tourDetail.status === 'PUBLISHED',
  featured: tourDetail.isFeatured,
  isFeatured: tourDetail.isFeatured,
  destinationId: tourDetail.destinationId || undefined,
  destinationIds: tourDetail.destinations?.map((d) => d.id) || [],
  destinations: tourDetail.destinations?.map((d) => d.name) || [],
});

interface AdminTourEditorFormProps {
  initialData: TourPackageFormData;
  isEditing: boolean;
  tourId?: number;
}

const AdminTourEditorForm: React.FC<AdminTourEditorFormProps> = ({
  initialData,
  isEditing,
  tourId,
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<EditorTab>('general');
  const [formData, setFormData] = useState<TourPackageFormData>(initialData);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createMutation = useCreateTourMutation(() => navigate(ADMIN_ROUTES.TOURS));
  const updateMutation = useUpdateTourMutation(() => navigate(ADMIN_ROUTES.TOURS));
  const isSaving = createMutation.isPending || updateMutation.isPending;

  const handleUpdate = (partial: Partial<TourPackageFormData>) => {
    setFormData((prev) => ({ ...prev, ...partial }));
    if (Object.keys(errors).length > 0) {
      setErrors((prev) => {
        const next = { ...prev };
        Object.keys(partial).forEach((k) => delete next[k]);
        return next;
      });
    }
  };

  const handleSave = () => {
    const rawPayload = {
      title: formData.title,
      slug: formData.slug || undefined,
      tourType: formData.tourType,
      description: formData.description || formData.overview || '',
      durationDays: Number(formData.durationDays),
      durationNights: formData.durationNights ? Number(formData.durationNights) : 0,
      basePrice: formData.basePrice ? Number(formData.basePrice) : Number(formData.priceUSD || 0),
      status: formData.isPublished ? ('PUBLISHED' as const) : ('DRAFT' as const),
      isFeatured: Boolean(formData.isFeatured || formData.featured),
      destinationId: formData.destinationId || null,
      destinationIds: formData.destinationIds || [],
      itinerary: formData.itinerary || [],
      inclusions: formData.inclusions || formData.included || [],
      exclusions: formData.exclusions || formData.excluded || [],
      images: formData.galleryImages || [],
    };

    const result = createTourSchema.safeParse(rawPayload);
    if (!result.success) {
      const errMap: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path.join('.');
        if (!errMap[key]) {
          errMap[key] = issue.message;
        }
      });
      setErrors(errMap);

      const firstError = result.error.issues[0];
      toast.error(firstError?.message || 'Please fix the errors in the form');
      const path = firstError?.path[0];
      if (path === 'title' || path === 'slug' || path === 'durationDays' || path === 'basePrice') {
        setActiveTab('general');
      } else if (path === 'itinerary') {
        setActiveTab('itinerary');
      } else if (path === 'destinationIds' || path === 'destinationId') {
        setActiveTab('destinations');
      }
      return;
    }

    setErrors({});

    const payload: CreateTourInput = {
      title: result.data.title,
      slug: result.data.slug,
      tourType: result.data.tourType,
      description: result.data.description,
      durationDays: result.data.durationDays,
      durationNights: result.data.durationNights,
      basePrice: result.data.basePrice,
      status: result.data.status,
      isFeatured: result.data.isFeatured,
      destinationId: result.data.destinationId ?? undefined,
      destinationIds: result.data.destinationIds,
      itinerary: result.data.itinerary,
      inclusions: result.data.inclusions,
      exclusions: result.data.exclusions,
      coverImage: coverImageFile || undefined,
      galleryImages: galleryFiles.length > 0 ? galleryFiles : undefined,
      images: formData.galleryImages,
    };

    if (isEditing && tourId) {
      updateMutation.mutate({ id: tourId, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            to={ADMIN_ROUTES.TOURS}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-bold font-outfit text-[#1F1B26]">
              {isEditing ? `Edit: ${formData.title || 'Tour Package'}` : 'Create New Tour Package'}
            </h1>
            <p className="text-xs text-slate-500">
              {isEditing ? 'Update itinerary days, media, and pricing.' : 'Build a custom signature tour.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsPreviewOpen(true)}
            className="rounded-xl text-xs font-bold gap-1.5"
          >
            <Eye className="w-4 h-4" />
            <span>Live Preview</span>
          </Button>

          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-xl bg-[#8069BF] hover:bg-[#6D57A5] text-white font-bold text-xs shadow-md shadow-[#8069BF]/20 gap-2"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isEditing ? 'Update Package' : 'Save Package'}</span>
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
            activeTab === 'general' ? 'bg-white text-[#8069BF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>1. General & Pricing</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('itinerary')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
            activeTab === 'itinerary' ? 'bg-white text-[#8069BF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>2. Itinerary Builder</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('media')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
            activeTab === 'media' ? 'bg-white text-[#8069BF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>3. Media Gallery</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('destinations')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
            activeTab === 'destinations' ? 'bg-white text-[#8069BF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>4. Destinations</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inclusions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
            activeTab === 'inclusions' ? 'bg-white text-[#8069BF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ListCheck className="w-4 h-4" />
          <span>5. Inclusions & Exclusions</span>
        </button>
      </div>

      {/* Active Tab Panel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
        {activeTab === 'general' && (
          <GeneralPricingForm formData={formData} onChange={handleUpdate} errors={errors} />
        )}
        {activeTab === 'itinerary' && (
          <ItineraryBuilder formData={formData} onChange={handleUpdate} />
        )}
        {activeTab === 'media' && (
          <MediaGalleryManager
            formData={formData}
            onChange={handleUpdate}
            onCoverFileChange={setCoverImageFile}
            onGalleryFilesChange={setGalleryFiles}
          />
        )}
        {activeTab === 'destinations' && (
          <DestinationsVehiclesLinker formData={formData} onChange={handleUpdate} />
        )}
        {activeTab === 'inclusions' && (
          <InclusionsExclusionsEditor formData={formData} onChange={handleUpdate} />
        )}
      </div>

      {/* Preview Modal */}
      {isPreviewOpen && (
        <TourLivePreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          tour={formData}
        />
      )}
    </div>
  );
};

export const AdminTourEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id && id !== 'new';
  const tourId = isEditing ? Number(id) : undefined;

  // Query Backend
  const { data: tourDetail, isLoading: isFetching } = useAdminTourDetailQuery(tourId);

  if (isEditing && isFetching) {
    return (
      <div className="flex items-center justify-center p-24 text-slate-500 gap-2">
        <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
        <span className="text-sm font-semibold">Loading tour package details...</span>
      </div>
    );
  }

  const initialFormData = tourDetail ? mapTourDetailToFormData(tourDetail) : DEFAULT_FORM_DATA;

  return (
    <AdminTourEditorForm
      key={tourDetail?.id ?? 'new'}
      initialData={initialFormData}
      isEditing={isEditing}
      tourId={tourId}
    />
  );
};

