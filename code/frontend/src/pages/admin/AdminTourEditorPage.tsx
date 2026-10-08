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
import { AdminButton } from '@/components/admin/common/AdminButton';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { createTourSchema } from '@/validations/tour.schema';

type EditorTab = 'general' | 'itinerary' | 'media' | 'destinations' | 'inclusions';

const TAB_STEPS: EditorTab[] = ['general', 'itinerary', 'media', 'destinations', 'inclusions'];

const TAB_INDEX_MAP: Record<EditorTab, number> = {
  general: 0,
  itinerary: 1,
  media: 2,
  destinations: 3,
  inclusions: 4,
};

const TAB_LABELS: Record<EditorTab, string> = {
  general: 'General & Pricing',
  itinerary: 'Itinerary Builder',
  media: 'Media Gallery',
  destinations: 'Destinations',
  inclusions: 'Inclusions & Exclusions',
};

const TAB_ICONS: Record<EditorTab, React.ComponentType<{ className?: string }>> = {
  general: Tag,
  itinerary: CalendarDays,
  media: ImageIcon,
  destinations: MapPin,
  inclusions: ListCheck,
};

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

  const validateStep = (step: EditorTab): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 'general') {
      if (!formData.title || !formData.title.trim()) {
        newErrors.title = 'Tour title is required';
      } else if (formData.title.length > 150) {
        newErrors.title = 'Title cannot exceed 150 characters';
      }

      if (formData.durationDays === undefined || formData.durationDays === null || isNaN(Number(formData.durationDays))) {
        newErrors.durationDays = 'Duration (Days) is required';
      } else if (Number(formData.durationDays) < 1) {
        newErrors.durationDays = 'Duration must be at least 1 day';
      } else if (Number(formData.durationDays) > 60) {
        newErrors.durationDays = 'Duration cannot exceed 60 days';
      }

      const price = formData.basePrice !== undefined ? formData.basePrice : formData.priceUSD;
      if (price === undefined || price === null || isNaN(Number(price))) {
        newErrors.basePrice = 'Base starting price is required';
      } else if (Number(price) < 0) {
        newErrors.basePrice = 'Base price cannot be negative';
      }
    }

    if (step === 'itinerary') {
      const days = formData.itinerary || [];
      if (days.length === 0) {
        newErrors.itinerary = 'At least 1 itinerary day is required';
      } else {
        days.forEach((day, idx) => {
          if (!day.title || !day.title.trim()) {
            newErrors[`itinerary.${idx}.title`] = `Day ${day.day || idx + 1} title is required`;
          }
          if (!day.description || !day.description.trim()) {
            newErrors[`itinerary.${idx}.description`] = `Day ${day.day || idx + 1} narrative description is required`;
          }
        });
      }
    }

    if (step === 'destinations') {
      const destIds = formData.destinationIds || [];
      const destNames = formData.destinations || [];
      if (destIds.length === 0 && destNames.length === 0) {
        newErrors.destinationIds = 'Please select at least one destination covered by this tour.';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
      return false;
    }

    // Clear step-specific errors if valid
    setErrors((prev) => {
      const next = { ...prev };
      if (step === 'general') {
        delete next.title;
        delete next.durationDays;
        delete next.durationNights;
        delete next.basePrice;
        delete next.priceUSD;
      } else if (step === 'itinerary') {
        delete next.itinerary;
        Object.keys(next).forEach((k) => {
          if (k.startsWith('itinerary.')) delete next[k];
        });
      } else if (step === 'destinations') {
        delete next.destinationIds;
        delete next.destinationId;
      }
      return next;
    });

    return true;
  };

  const handleTabChange = (targetTab: EditorTab) => {
    const currentIdx = TAB_INDEX_MAP[activeTab];
    const targetIdx = TAB_INDEX_MAP[targetTab];

    // Going backward or clicking same tab is always permitted
    if (targetIdx <= currentIdx) {
      setActiveTab(targetTab);
      return;
    }

    // If advancing forward, validate all preceding steps
    for (let i = currentIdx; i < targetIdx; i++) {
      const stepToValidate = TAB_STEPS[i];
      const isValid = validateStep(stepToValidate);
      if (!isValid) {
        setActiveTab(stepToValidate);
        return;
      }
    }

    setActiveTab(targetTab);
  };

  const handleNextStep = () => {
    const currentIdx = TAB_INDEX_MAP[activeTab];
    if (currentIdx < TAB_STEPS.length - 1) {
      const nextTab = TAB_STEPS[currentIdx + 1];
      handleTabChange(nextTab);
    }
  };

  const handlePrevStep = () => {
    const currentIdx = TAB_INDEX_MAP[activeTab];
    if (currentIdx > 0) {
      setActiveTab(TAB_STEPS[currentIdx - 1]);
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

      // Automatically switch to the earliest tab containing errors without a disruptive toast
      const firstError = result.error.issues[0];
      const path = firstError?.path[0];
      if (path === 'title' || path === 'slug' || path === 'durationDays' || path === 'basePrice') {
        setActiveTab('general');
      } else if (path === 'itinerary') {
        setActiveTab('itinerary');
      } else if (path === 'images' || path === 'imageUrl') {
        setActiveTab('media');
      } else if (path === 'destinationIds' || path === 'destinationId') {
        setActiveTab('destinations');
      } else if (path === 'inclusions' || path === 'exclusions') {
        setActiveTab('inclusions');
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

  const currentStepIdx = TAB_INDEX_MAP[activeTab];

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
          <AdminButton
            variant="outline"
            icon={<Eye className="w-4 h-4" />}
            onClick={() => setIsPreviewOpen(true)}
          >
            Live Preview
          </AdminButton>

          <AdminButton
            variant="primary"
            icon={<Save className="w-4 h-4" />}
            isLoading={isSaving}
            onClick={handleSave}
          >
            {isEditing ? 'Update Package' : 'Save Package'}
          </AdminButton>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
        <div className="bg-white p-1 sm:p-1.5 rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-xs flex flex-nowrap items-center gap-1 sm:gap-1.5 w-max">
          {TAB_STEPS.map((tabKey, idx) => {
            const isActive = activeTab === tabKey;
            const Icon = TAB_ICONS[tabKey];
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => handleTabChange(tabKey)}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#1F1B26] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#C9A74D]' : 'text-slate-400'}`} />
                <span>{`${idx + 1}. ${TAB_LABELS[tabKey]}`}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Panel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-8">
        {activeTab === 'general' && (
          <GeneralPricingForm formData={formData} onChange={handleUpdate} errors={errors} />
        )}
        {activeTab === 'itinerary' && (
          <ItineraryBuilder formData={formData} onChange={handleUpdate} errors={errors} />
        )}
        {activeTab === 'media' && (
          <MediaGalleryManager
            formData={formData}
            onChange={handleUpdate}
            onCoverFileChange={setCoverImageFile}
            onGalleryFilesChange={setGalleryFiles}
            errors={errors}
          />
        )}
        {activeTab === 'destinations' && (
          <DestinationsVehiclesLinker formData={formData} onChange={handleUpdate} errors={errors} />
        )}
        {activeTab === 'inclusions' && (
          <InclusionsExclusionsEditor formData={formData} onChange={handleUpdate} />
        )}

        {/* Step Navigation Controls Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div>
            {currentStepIdx > 0 && (
              <AdminButton
                variant="outline"
                icon={<ChevronLeft className="w-4 h-4" />}
                onClick={handlePrevStep}
              >
                Back: {TAB_LABELS[TAB_STEPS[currentStepIdx - 1]]}
              </AdminButton>
            )}
          </div>

          <div className="flex items-center gap-3">
            {currentStepIdx < TAB_STEPS.length - 1 ? (
              <AdminButton
                variant="primary"
                onClick={handleNextStep}
              >
                <span>Continue: {TAB_LABELS[TAB_STEPS[currentStepIdx + 1]]}</span>
                <ChevronRight className="w-4 h-4" />
              </AdminButton>
            ) : (
              <AdminButton
                variant="primary"
                icon={<Save className="w-4 h-4" />}
                isLoading={isSaving}
                onClick={handleSave}
              >
                {isEditing ? 'Update Tour Package' : 'Save & Publish Tour'}
              </AdminButton>
            )}
          </div>
        </div>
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

