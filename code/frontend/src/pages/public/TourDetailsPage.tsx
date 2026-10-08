import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePublicTourDetailQuery } from '@/hooks/queries/useToursQuery';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { Loader2 } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

// Modular Components
import { TourDetailsHeader } from '@/components/tours/details/TourDetailsHeader';
import { TourGallery } from '@/components/tours/details/TourGallery';
import { TourQuickMetrics } from '@/components/tours/details/TourQuickMetrics';
import { TourOverview } from '@/components/tours/details/TourOverview';
import { TourItineraryTimeline } from '@/components/tours/details/TourItineraryTimeline';
import { TourInclusionsExclusions } from '@/components/tours/details/TourInclusionsExclusions';
import { TourStaysShowcase } from '@/components/tours/details/TourStaysShowcase';
import { TourVehicleGuideInfo } from '@/components/tours/details/TourVehicleGuideInfo';
import { TourBookingWidget } from '@/components/tours/details/TourBookingWidget';
import { TourFAQSection } from '@/components/tours/details/TourFAQSection';
import { TourReviewsSection } from '@/components/tours/details/TourReviewsSection';
import { RelatedToursSection } from '@/components/tours/details/RelatedToursSection';

export const TourDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Scroll to top on ID change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  // Lookup tour dynamically from backend API
  const { data: tour, isLoading, isError } = usePublicTourDetailQuery(id);

  // Collect and deduplicate all admin-added images
  const galleryImages = useMemo(() => {
    if (!tour) return [];
    const list: string[] = [];
    if (tour.imageUrl && typeof tour.imageUrl === 'string' && tour.imageUrl.trim()) {
      list.push(tour.imageUrl.trim());
    }
    const addList = (arr?: string[]) => {
      if (Array.isArray(arr)) {
        arr.forEach((img) => {
          if (typeof img === 'string' && img.trim() && !list.includes(img.trim())) {
            list.push(img.trim());
          }
        });
      }
    };
    addList(tour.images);
    addList(tour.galleryImages);
    return list;
  }, [tour]);

  const tourSchema = useMemo(() => {
    if (!tour) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: tour.title,
      description: tour.description || tour.overview,
      image: tour.imageUrl || galleryImages[0] || 'https://wayfarersrilanka.com/images/sigiriya_hero_bg.jpg',
      touristType: 'Luxury Leisure Traveler',
      offers: {
        '@type': 'Offer',
        price: tour.basePrice || tour.priceUSD || '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `https://wayfarersrilanka.com/tours/${tour.id}`,
      },
      provider: {
        '@type': 'TravelAgency',
        name: 'Wayfarer Sri Lanka',
        url: 'https://wayfarersrilanka.com',
      },
    };
  }, [tour, galleryImages]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-[#faf7fc] gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#1c3829]" />
        <p className="text-sm font-semibold text-slate-600">Loading tour package details...</p>
      </div>
    );
  }

  if (isError || !tour) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-[#faf7fc]">
        <span className="text-6xl mb-4">🧭</span>
        <h1 className="text-2xl font-bold text-[#1F1B26]">Tour Package Not Found</h1>
        <p className="text-slate-500 max-w-md mt-2 text-sm">
          The requested tour package does not exist or may have been archived.
        </p>
        <Link
          to={PUBLIC_ROUTES.TOURS}
          className="mt-6 px-5 py-2.5 rounded-xl bg-[#1c3829] text-white text-xs font-bold hover:bg-[#14291e] transition shadow-md"
        >
          Explore All Curated Tours
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#faf7fc] text-[#1F1B26] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title={tour.title}
        description={tour.description || tour.overview || `Experience ${tour.title} with private luxury transport in Sri Lanka.`}
        canonicalUrl={`/tours/${tour.id}`}
        ogImage={tour.imageUrl || galleryImages[0]}
        ogType="product"
        schema={tourSchema}
      />
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. Header Section */}
        <TourDetailsHeader tour={tour} />

        {/* 2. Photo Gallery Collage (Only if admin provided images) */}
        <TourGallery images={galleryImages} title={tour.title} />

        {/* 3. Quick Metrics Bar (Only if admin configured quick metrics) */}
        <TourQuickMetrics metrics={tour.quickMetrics} />

        {/* 4. Two-Column Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview & Story */}
            <TourOverview
              overview={tour.overview || tour.description}
              highlights={tour.highlights}
            />

            {/* Day-by-Day Timeline */}
            <TourItineraryTimeline itinerary={tour.itinerary || []} />

            {/* Inclusions & Exclusions */}
            <TourInclusionsExclusions
              included={tour.included || tour.inclusions}
              excluded={tour.excluded || tour.exclusions}
            />

            {/* Curated Hotel Stays */}
            <TourStaysShowcase hotels={tour.hotels || []} />

            {/* Chauffeured Fleet & Guide */}
            <TourVehicleGuideInfo />

            {/* Essential FAQs */}
            <TourFAQSection faqs={tour.faqs || []} />

            {/* Verified Reviews */}
            <TourReviewsSection
              tourId={tour.id ?? ''}
              tourTitle={tour.title}
            />
          </div>

          {/* Sticky Booking Sidebar (4 Cols) */}
          <div className="lg:col-span-4">
            <TourBookingWidget tour={tour} />
          </div>
        </div>

        {/* 5. Related Alternative Curated Tours */}
        <RelatedToursSection currentTourId={String(tour.id)} />
      </div>
    </div>
  );
};
