import React, { useState } from 'react';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface TourGalleryProps {
  images: string[];
  title: string;
}

export const TourGallery: React.FC<TourGalleryProps> = ({ images, title }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const validImages = (images || []).filter(
    (img) => typeof img === 'string' && img.trim().length > 0,
  );

  if (validImages.length === 0) {
    return null;
  }

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % validImages.length);
  };

  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  const openLightbox = (index: number) => {
    setActiveImageIdx(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#ece6d9] bg-slate-900 group">
        {/* Case 1: Exactly 1 Image */}
        {validImages.length === 1 && (
          <div
            className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden cursor-pointer"
            onClick={() => openLightbox(0)}
          >
            <img
              src={validImages[0]}
              alt={`${title} highlight`}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </div>
        )}

        {/* Case 2: Exactly 2 Images */}
        {validImages.length === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 aspect-[16/9] md:aspect-[21/9]">
            {validImages.map((img, idx) => (
              <div
                key={idx}
                className="relative h-full overflow-hidden cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={img}
                  alt={`${title} highlight ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        )}

        {/* Case 3: Exactly 3 Images */}
        {validImages.length === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 aspect-[16/9] md:aspect-[21/9]">
            <div
              className="md:col-span-2 relative h-full overflow-hidden cursor-pointer"
              onClick={() => openLightbox(0)}
            >
              <img
                src={validImages[0]}
                alt={`${title} highlight 1`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
            <div className="hidden md:grid col-span-1 grid-rows-2 gap-2 h-full">
              {validImages.slice(1, 3).map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-full overflow-hidden cursor-pointer"
                  onClick={() => openLightbox(idx + 1)}
                >
                  <img
                    src={img}
                    alt={`${title} detail ${idx + 2}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 hover:bg-transparent transition-colors" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Case 4: Exactly 4 Images */}
        {validImages.length === 4 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[16/9] md:aspect-[21/9]">
            <div
              className="md:col-span-2 relative h-full overflow-hidden cursor-pointer"
              onClick={() => openLightbox(0)}
            >
              <img
                src={validImages[0]}
                alt={`${title} highlight 1`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
            <div
              className="hidden md:block col-span-1 relative h-full overflow-hidden cursor-pointer"
              onClick={() => openLightbox(1)}
            >
              <img
                src={validImages[1]}
                alt={`${title} highlight 2`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="hidden md:grid col-span-1 grid-rows-2 gap-2 h-full">
              {validImages.slice(2, 4).map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-full overflow-hidden cursor-pointer"
                  onClick={() => openLightbox(idx + 2)}
                >
                  <img
                    src={img}
                    alt={`${title} detail ${idx + 3}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Case 5: 5 or more Images (Collage Bento Grid) */}
        {validImages.length >= 5 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[16/9] md:aspect-[21/9]">
            <div
              className="md:col-span-2 relative h-full overflow-hidden cursor-pointer"
              onClick={() => openLightbox(0)}
            >
              <img
                src={validImages[0]}
                alt={`${title} highlight 1`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            <div className="hidden md:grid col-span-2 grid-cols-2 gap-2 h-full">
              {validImages.slice(1, 5).map((img, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden cursor-pointer h-full bg-slate-800"
                  onClick={() => openLightbox(index + 1)}
                >
                  <img
                    src={img}
                    alt={`${title} detail ${index + 2}`}
                    className="w-full h-full object-cover hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 hover:bg-transparent transition-colors" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View All Photos Badge Trigger */}
        <button
          type="button"
          onClick={() => openLightbox(0)}
          className="absolute bottom-4 right-4 z-10 px-4 py-2 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 text-xs font-semibold backdrop-blur-md flex items-center gap-2 shadow-lg transition hover:scale-105 cursor-pointer"
        >
          <Images className="w-4 h-4 text-[#C9A74D]" />
          <span>
            {validImages.length === 1
              ? 'View Full Photo'
              : `View Photo Gallery (${validImages.length})`}
          </span>
        </button>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4 animate-fade-in">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition cursor-pointer z-50"
            aria-label="Close photo view"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4">
            <div className="relative w-full h-[65vh] flex items-center justify-center">
              <img
                src={validImages[activeImageIdx]}
                alt={`${title} slide ${activeImageIdx + 1}`}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />

              {validImages.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {validImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto max-w-full p-2">
                {validImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition cursor-pointer shrink-0 ${
                      activeImageIdx === idx
                        ? 'border-[#C9A74D] scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
