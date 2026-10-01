import React, { useState } from 'react';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface TourGalleryProps {
  images: string[];
  title: string;
}

export const TourGallery: React.FC<TourGalleryProps> = ({ images, title }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const galleryList = images.length > 0 ? images : [images[0] || ''];

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % galleryList.length);
  };

  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + galleryList.length) % galleryList.length);
  };

  return (
    <>
      {/* Collage Grid Layout */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#ece6d9] bg-slate-900 group">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[16/9] md:aspect-[21/9]">
          {/* Main Large Banner (Cols 1-2) */}
          <div
            className="md:col-span-2 relative h-full overflow-hidden cursor-pointer"
            onClick={() => {
              setActiveImageIdx(0);
              setLightboxOpen(true);
            }}
          >
            <img
              src={galleryList[0]}
              alt={`${title} highlight 1`}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>

          {/* Sub Images (Cols 3-4) */}
          <div className="hidden md:grid col-span-2 grid-cols-2 gap-2 h-full">
            {galleryList.slice(1, 5).map((img, index) => (
              <div
                key={index}
                className="relative overflow-hidden cursor-pointer h-full bg-slate-800"
                onClick={() => {
                  setActiveImageIdx(index + 1);
                  setLightboxOpen(true);
                }}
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

        {/* View All Photos Badge Trigger */}
        <button
          type="button"
          onClick={() => {
            setActiveImageIdx(0);
            setLightboxOpen(true);
          }}
          className="absolute bottom-4 right-4 z-10 px-4 py-2 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 text-xs font-semibold backdrop-blur-md flex items-center gap-2 shadow-lg transition hover:scale-105 cursor-pointer"
        >
          <Images className="w-4 h-4 text-[#C9A74D]" />
          <span>View Photo Gallery ({galleryList.length})</span>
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
                src={galleryList[activeImageIdx]}
                alt={`${title} slide ${activeImageIdx + 1}`}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />

              {galleryList.length > 1 && (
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
            <div className="flex items-center gap-2 overflow-x-auto max-w-full p-2">
              {galleryList.map((img, idx) => (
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
          </div>
        </div>
      )}
    </>
  );
};
