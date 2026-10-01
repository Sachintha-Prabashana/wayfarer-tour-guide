import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Compass,
  DollarSign,
  Search,
  Plane,
  Eye,
} from 'lucide-react';
import { HERO_SLIDES, type DestinationHotspot } from '@/data/heroSlidesData';
import { LocationGoogleModal } from '../home/LocationGoogleModal';
import { HeroHelicopterGeographicView } from '../home/HeroHelicopterGeographicView';
import { PUBLIC_ROUTES } from '@/routes/routePaths';
import { useCurrency } from '@/hooks/useCurrency';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { currentCurrency } = useCurrency();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isHelicopterMode, setIsHelicopterMode] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<DestinationHotspot | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<DestinationHotspot | null>(null);

  // Floating search inputs
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('');

  // Mouse coordinates for gentle 3D parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  const currentSlide = HERO_SLIDES[currentSlideIndex];
  const prevSlideIndex = (currentSlideIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
  const nextSlideIndex = (currentSlideIndex + 1) % HERO_SLIDES.length;

  const prevSlide = HERO_SLIDES[prevSlideIndex];
  const nextSlide = HERO_SLIDES[nextSlideIndex];

  // Auto-slide every 9 seconds if not in helicopter mode or hovering hotspot
  useEffect(() => {
    if (isHelicopterMode || activeHotspot || hoveredHotspot) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [isHelicopterMode, activeHotspot, hoveredHotspot]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(PUBLIC_ROUTES.TOURS);
  };

  return (
    <div
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between overflow-hidden bg-slate-950 text-white select-none"
    >
      {/* 1. Full-Bleed Panoramic Scenic Background with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          key={currentSlide.id}
          src={currentSlide.groundImage}
          alt={`${currentSlide.title} Sri Lanka`}
          className="w-full h-full object-cover transition-all duration-1000 ease-out filter brightness-[0.78] contrast-[1.08] scale-105"
          style={{
            transform: `scale(1.06) translate3d(${mousePos.x * -18}px, ${mousePos.y * -14}px, 0)`,
          }}
        />

        {/* Cinematic Vignette & Atmospheric Fog Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-slate-950/50 pointer-events-none" />
      </div>

      {/* Real Full-Viewport Interactive Helicopter Geographic Explorer */}
      {isHelicopterMode && (
        <HeroHelicopterGeographicView
          currentSlide={currentSlide}
          onClose={() => setIsHelicopterMode(false)}
        />
      )}

      {/* 2. Top Helicopter Mode Toggle Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setIsHelicopterMode(!isHelicopterMode)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide backdrop-blur-md border transition-all cursor-pointer shadow-lg ${
            isHelicopterMode
              ? 'bg-white text-slate-950 border-white shadow-white/20 scale-102'
              : 'bg-black/50 text-white hover:bg-black/75 border-white/20 hover:border-white/40'
          }`}
          title="Toggle 3D Helicopter Aerial Perspective"
        >
          <Plane
            className={`w-3.5 h-3.5 stroke-[1.75] ${isHelicopterMode ? 'rotate-45 text-slate-950' : 'text-white'}`}
          />
          <span>{isHelicopterMode ? 'Exit Aerial View' : 'Helicopter Aerial View'}</span>
        </button>
      </div>

      {/* 3. Interactive Cursor Location Hotspots on Landscape */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {currentSlide.hotspots.map((hotspot) => {
          const isHovered = hoveredHotspot?.id === hotspot.id;
          return (
            <div
              key={hotspot.id}
              className="absolute pointer-events-auto cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              onMouseEnter={() => setHoveredHotspot(hotspot)}
              onMouseLeave={() => setHoveredHotspot(null)}
              onClick={() => setActiveHotspot(hotspot)}
            >
              {/* Outer Pulsing Ring */}
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 rounded-full border border-white/60 animate-ping" />
                <span className="absolute w-6 h-6 rounded-full border border-white/40" />
                <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center shadow-lg shadow-black/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                </div>

                {/* Hotspot Floating Tooltip on Hover */}
                {isHovered && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-xl bg-slate-950/90 border border-white/20 shadow-2xl backdrop-blur-md text-left z-30 animate-in fade-in zoom-in-95 duration-150">
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <MapPin className="w-3 h-3 stroke-[2] text-white" />
                      <span className="truncate">{hotspot.name}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {hotspot.elevation} • Click for Google Maps
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Center Hero Typography (Exact Reference Style: Script + Monumental Wordmark + Mirror Reflection) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center text-center py-8 sm:py-12">
        {/* Script Cursive Eyebrow */}
        <div
          className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-white/95 tracking-wide drop-shadow-lg mb-[-12px] sm:mb-[-22px] z-20 select-none font-light"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {currentSlide.scriptText}
        </div>

        {/* Monumental Destination Wordmark */}
        <div className="relative select-none">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] xl:text-[160px] font-extrabold tracking-wider uppercase text-white/90 leading-none drop-shadow-2xl font-sans">
            {currentSlide.title}
          </h1>

          {/* Inverted Mirror Water Reflection */}
          <div
            aria-hidden="true"
            className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] xl:text-[160px] font-extrabold tracking-wider uppercase text-white leading-none font-sans scale-y-[-1] pointer-events-none select-none opacity-20 filter blur-[1px] mt-[-10px] sm:mt-[-20px]"
            style={{
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 65%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 65%)',
            }}
          >
            {currentSlide.title}
          </div>
        </div>

        {/* Slide Numbers (01  02  03  04  05) */}
        <div className="flex items-center gap-6 text-xs sm:text-sm font-semibold tracking-widest text-white/60 mt-2 sm:mt-4 z-20">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlideIndex(idx)}
                className={`transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-white font-bold scale-110 border-b-2 border-white pb-0.5'
                    : 'hover:text-white/90 text-white/40'
                }`}
              >
                {slide.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Left & Right Circular Navigation Controls (Matching Reference) */}
      <div className="absolute inset-y-0 left-4 sm:left-8 right-4 sm:right-8 z-20 flex items-center justify-between pointer-events-none">
        {/* Left Circular Prev Button: ( < Kandy ) */}
        <button
          type="button"
          onClick={() => setCurrentSlideIndex(prevSlideIndex)}
          className="pointer-events-auto flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-all group cursor-pointer"
          title={`Previous: ${prevSlide.title}`}
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 group-hover:border-white flex items-center justify-center bg-black/25 backdrop-blur-md transition-all group-hover:scale-105 shadow-lg">
            <ChevronLeft className="w-5 h-5 stroke-[1.75] text-white" />
          </div>
          <span className="hidden md:inline font-sans uppercase tracking-wider text-xs">
            {prevSlide.title}
          </span>
        </button>

        {/* Right Circular Next Button: ( Sigiriya > ) */}
        <button
          type="button"
          onClick={() => setCurrentSlideIndex(nextSlideIndex)}
          className="pointer-events-auto flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-all group cursor-pointer"
          title={`Next: ${nextSlide.title}`}
        >
          <span className="hidden md:inline font-sans uppercase tracking-wider text-xs">
            {nextSlide.title}
          </span>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 group-hover:border-white flex items-center justify-center bg-black/25 backdrop-blur-md transition-all group-hover:scale-105 shadow-lg">
            <ChevronRight className="w-5 h-5 stroke-[1.75] text-white" />
          </div>
        </button>
      </div>

      {/* 6. Floating Frosted-Glass Search Console (Monochrome Outline Icons Matching Reference) */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 sm:pb-10">
        <form
          onSubmit={handleSearchSubmit}
          className="rounded-2xl sm:rounded-full bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-xl shadow-2xl p-2 sm:p-2.5 flex flex-col md:flex-row items-center justify-between gap-2 sm:gap-4 transition-all"
        >
          {/* Field 1: Destination */}
          <div className="flex-1 w-full flex items-center gap-2.5 px-4 py-2 border-b md:border-b-0 md:border-r border-white/15">
            <MapPin className="w-4 h-4 stroke-[1.5] text-white/80 shrink-0" />
            <div className="flex-1 text-left">
              <label
                htmlFor="hero-dest"
                className="block text-[10px] uppercase font-semibold tracking-wider text-white/70"
              >
                Destination
              </label>
              <select
                id="hero-dest"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-slate-900"
              >
                <option value="">All Sri Lanka Regions</option>
                <option value="ella">Ella & Hill Country</option>
                <option value="sigiriya">Sigiriya & Cultural Triangle</option>
                <option value="kandy">Royal Kandy Kingdom</option>
                <option value="yala">Yala & Wildlife Parks</option>
                <option value="galle">Galle & Southern Coast</option>
              </select>
            </div>
          </div>

          {/* Field 2: Activities & Themes */}
          <div className="flex-1 w-full flex items-center gap-2.5 px-4 py-2 border-b md:border-b-0 md:border-r border-white/15">
            <Compass className="w-4 h-4 stroke-[1.5] text-white/80 shrink-0" />
            <div className="flex-1 text-left">
              <label
                htmlFor="hero-activity"
                className="block text-[10px] uppercase font-semibold tracking-wider text-white/70"
              >
                Activities & Themes
              </label>
              <select
                id="hero-activity"
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-slate-900"
              >
                <option value="">All Experiences</option>
                <option value="cultural">UNESCO World Heritage</option>
                <option value="adventure">Highland Train & Trekking</option>
                <option value="wildlife">4x4 Leopard Safari</option>
                <option value="beach">Coastal Luxury & Whales</option>
                <option value="tea">Ceylon Tea Bungalow Trails</option>
              </select>
            </div>
          </div>

          {/* Field 3: Average Price / Currency */}
          <div className="flex-1 w-full flex items-center gap-2.5 px-4 py-2">
            <DollarSign className="w-4 h-4 stroke-[1.5] text-white/80 shrink-0" />
            <div className="flex-1 text-left">
              <label
                htmlFor="hero-price"
                className="block text-[10px] uppercase font-semibold tracking-wider text-white/70"
              >
                Average Price ({currentCurrency})
              </label>
              <select
                id="hero-price"
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-slate-900"
              >
                <option value="">Flexible Budget</option>
                <option value="under800">Under $800 / person</option>
                <option value="800-1500">$800 – $1,500 / person</option>
                <option value="luxury">$1,500+ Luxury VIP</option>
              </select>
            </div>
          </div>

          {/* Submit Search Button (Solid White Pill Matching Reference) */}
          <button
            type="submit"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl sm:rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs shadow-xl transition-all hover:scale-102 active:scale-98 cursor-pointer shrink-0"
          >
            <Search className="w-3.5 h-3.5 stroke-[2.2] text-slate-950" />
            <span>Search</span>
          </button>
        </form>

        {/* Quick Hint for Location Hotspots & Google Maps */}
        <div className="pt-3 text-center text-[11px] text-white/70 font-light flex items-center justify-center gap-2">
          <Eye className="w-3 h-3 stroke-[1.5] text-white/80" />
          <span>
            Move cursor across scenery to inspect landmarks • Click pins for Google Maps satellite &
            3D Earth view
          </span>
        </div>
      </div>

      {/* 7. Google Maps & Google Earth 3D Modal */}
      <LocationGoogleModal hotspot={activeHotspot} onClose={() => setActiveHotspot(null)} />
    </div>
  );
};
