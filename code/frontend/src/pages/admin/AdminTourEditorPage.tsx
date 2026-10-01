import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { tourService } from '@/services/tourService';
import type { TourPackage, TourCategory } from '@/types/tour';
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
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';
import sigiriyaImg from '@/assets/images/sigiriya_hero_bg.jpg';
import teaImg from '@/assets/images/ceylon_tea_highlands.jpg';
import nineArchImg from '@/assets/images/nine_arch.jpg';

type EditorTab = 'general' | 'media' | 'itinerary' | 'destinations' | 'inclusions';

const DEFAULT_NEW_TOUR: TourPackage = {
  id: '',
  title: '',
  subtitle: '',
  category: 'cultural',
  categoryLabel: 'Cultural & Heritage',
  badge: 'Signature',
  destinations: ['Sigiriya', 'Dambulla', 'Kandy'],
  supportedVehicles: ['Sedan', 'SUV', 'Van'],
  durationDays: 5,
  durationNights: 4,
  priceUSD: 480,
  rating: 5.0,
  reviewsCount: 0,
  featured: false,
  isPublished: true,
  image: sigiriyaImg,
  galleryImages: [sigiriyaImg, teaImg, nineArchImg],
  overview:
    'Experience the magic of Sri Lanka on this tailor-made journey featuring UNESCO World Heritage citadels, lush misty tea hills, and luxury boutique stays with a certified private chauffeur.',
  highlights: [
    'Private luxury AC vehicle with dedicated certified tourist chauffeur guide',
    'Sunrise climb of UNESCO 5th-century Sigiriya Lion Rock Citadel',
    'Scenic drive through emerald Ceylon tea plantations',
  ],
  included: [
    'Private AC vehicle with dedicated licensed Tourist Driver Guide',
    'All fuel, tolls, parking, and driver allowances',
    '4 Nights stay in luxury boutique hotels with breakfast',
  ],
  excluded: ['International flights & visa fees', 'Personal expenses and alcoholic drinks'],
  quickMetrics: {
    pace: 'Curated Leisure Pace',
    groupType: 'Private VIP Group',
    accommodations: '4★ & 5★ Boutique Stays',
    bestSeason: 'Year-Round (All Seasons)',
    totalDistance: '~380 km Scenic Route',
    language: 'English Licensed Chauffeur',
  },
  itinerary: [
    {
      day: 1,
      title: 'Day 1: Arrival in Colombo & Transfer to Sigiriya',
      subtitle: 'North Central Cultural Plains',
      description:
        'VIP meet & greet at Bandaranaike International Airport, followed by a comfortable scenic transfer to Sigiriya with optional coconut water stop.',
      driveInfo: '145 km • 3.5 Hours Private Drive',
      accommodation: 'Aliya Resort & Spa / Heritance Kandalama',
      meals: ['Dinner'],
      activities: ['Airport VIP Welcome', 'Scenic Countryside Drive'],
    },
    {
      day: 2,
      title: 'Day 2: Sunrise Lion Rock Citadel & Village Safari',
      subtitle: 'Ancient Kingdoms of Ceylon',
      description:
        'Ascend the iconic Sigiriya Rock fortress in the cool morning breeze. In the afternoon, enjoy an authentic village catamaran boat ride and traditional rice & curry.',
      driveInfo: '30 km Local Sightseeing',
      accommodation: 'Aliya Resort & Spa / Heritance Kandalama',
      meals: ['Breakfast', 'Lunch', 'Dinner'],
      activities: ['Sigiriya Fortress Climb', 'Catamaran Boat Safari', 'Traditional Cooking Demo'],
    },
    {
      day: 3,
      title: 'Day 3: Dambulla Cave Temples & Royal City of Kandy',
      subtitle: 'Sacred Hill Country Gateway',
      description:
        'Visit the Golden Rock Cave Temples in Dambulla, then journey up the winding hills to Kandy to witness the sacred evening Puja blessing at the Temple of the Tooth Relic.',
      driveInfo: '90 km • 2.5 Hours Drive',
      accommodation: "Grand Kandyan Hotel / Earl's Regency",
      meals: ['Breakfast', 'Dinner'],
      activities: ['Dambulla Cave Complex', 'Spices & Herbal Garden', 'Kandy Temple of Tooth'],
    },
  ],
};

export const AdminTourEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id && id !== 'new');

  const [activeTab, setActiveTab] = useState<EditorTab>('general');
  const [formData, setFormData] = useState<TourPackage>(() => {
    if (isEditing && id) {
      const existing = tourService.getTourById(id);
      if (existing) {
        return {
          ...existing,
          durationNights:
            existing.durationNights || (existing.durationDays > 1 ? existing.durationDays - 1 : 1),
        };
      }
    }
    return DEFAULT_NEW_TOUR;
  });

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Sync state if id changes
  useEffect(() => {
    if (isEditing && id) {
      const existing = tourService.getTourById(id);
      if (existing) {
        setFormData({
          ...existing,
          durationNights:
            existing.durationNights || (existing.durationDays > 1 ? existing.durationDays - 1 : 1),
        });
      } else {
        toast.error(`Tour with ID "${id}" not found.`);
        navigate(ADMIN_ROUTES.TOURS);
      }
    }
  }, [id, isEditing, navigate]);

  const handleUpdate = (updated: Partial<TourPackage>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
  };

  const validateForm = (): boolean => {
    if (!formData.title.trim()) {
      toast.error('Tour Title is required.');
      setActiveTab('general');
      return false;
    }
    if (!formData.priceUSD || formData.priceUSD <= 0) {
      toast.error('Please enter a valid base price in USD.');
      setActiveTab('general');
      return false;
    }
    if (!formData.destinations || formData.destinations.length === 0) {
      toast.error('Please select at least 1 destination covered in this tour.');
      setActiveTab('destinations');
      return false;
    }
    if (!formData.supportedVehicles || formData.supportedVehicles.length === 0) {
      toast.error('Please connect at least 1 vehicle option for this tour.');
      setActiveTab('destinations');
      return false;
    }
    return true;
  };

  const handleSave = (publishImmediately: boolean) => {
    if (!validateForm()) return;
    setIsSaving(true);

    try {
      const payload: TourPackage = {
        ...formData,
        isPublished: publishImmediately,
        durationNights:
          formData.durationNights || (formData.durationDays > 1 ? formData.durationDays - 1 : 1),
      };

      if (isEditing && id) {
        const result = tourService.updateTour(id, payload);
        if (result) {
          toast.success(`Tour package "${result.title}" updated successfully!`, {
            icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
          });
          navigate(ADMIN_ROUTES.TOURS);
        } else {
          toast.error('Failed to update tour package.');
        }
      } else {
        const created = tourService.createTour(payload);
        toast.success(`Tour package "${created.title}" created successfully!`, {
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
        });
        navigate(ADMIN_ROUTES.TOURS);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const tabs: { id: EditorTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'general', label: '1. General & Pricing', icon: Tag },
    { id: 'media', label: '2. Media & Gallery', icon: ImageIcon },
    { id: 'itinerary', label: '3. Day-by-Day Itinerary', icon: CalendarDays },
    { id: 'destinations', label: '4. Destinations & Fleet', icon: MapPin },
    { id: 'inclusions', label: '5. Inclusions & Highlights', icon: ListCheck },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <Link
            to={ADMIN_ROUTES.TOURS}
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition shrink-0"
            title="Back to Tour Catalog"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#1F1B26] font-outfit">
                {isEditing ? 'Edit Tour Package' : 'Create New Tour Package'}
              </h1>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  formData.isPublished !== false
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-amber-50 text-amber-700 border-amber-300'
                }`}
              >
                {formData.isPublished !== false ? 'Live Status: Published' : 'Live Status: Draft'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing
                ? `Updating package ${formData.id} (${formData.title || 'Untitled'})`
                : 'Configure package details, day schedules, visual gallery, and fleet compatibility.'}
            </p>
          </div>
        </div>

        {/* Action Buttons in Header */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsPreviewOpen(true)}
            className="rounded-xl text-xs font-bold border-slate-300 text-slate-700 hover:bg-slate-100 flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4 text-[#8069BF]" />
            Live Preview
          </Button>

          <Button
            type="button"
            size="sm"
            disabled={isSaving}
            onClick={() => handleSave(true)}
            className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shadow-md shadow-[#8069BF]/25 flex items-center gap-1.5 px-4"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Publish & Save'}
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 select-none ${
                isActive
                  ? 'bg-[#8069BF] text-white shadow-md shadow-[#8069BF]/20'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === 'general' && (
          <GeneralPricingForm formData={formData} onChange={handleUpdate} />
        )}

        {activeTab === 'media' && (
          <MediaGalleryManager formData={formData} onChange={handleUpdate} />
        )}

        {activeTab === 'itinerary' && (
          <ItineraryBuilder formData={formData} onChange={handleUpdate} />
        )}

        {activeTab === 'destinations' && (
          <DestinationsVehiclesLinker formData={formData} onChange={handleUpdate} />
        )}

        {activeTab === 'inclusions' && (
          <InclusionsExclusionsEditor formData={formData} onChange={handleUpdate} />
        )}
      </div>

      {/* Sticky Bottom Actions Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 sm:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <Link
            to={ADMIN_ROUTES.TOURS}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 transition"
          >
            Cancel & Exit
          </Link>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsPreviewOpen(true)}
              className="rounded-xl text-xs font-bold text-slate-700"
            >
              <Eye className="w-3.5 h-3.5 mr-1 text-[#8069BF]" />
              Guest View Preview
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSaving}
              onClick={() => handleSave(false)}
              className="rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100"
            >
              Save as Draft (Hidden)
            </Button>

            <Button
              type="button"
              size="sm"
              disabled={isSaving}
              onClick={() => handleSave(true)}
              className="rounded-xl text-xs font-bold bg-[#8069BF] hover:bg-[#6752A5] text-white shadow-md shadow-[#8069BF]/25"
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              Publish Live
            </Button>
          </div>
        </div>
      </div>

      {/* Live Preview Modal */}
      <TourLivePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        tour={formData}
      />
    </div>
  );
};
