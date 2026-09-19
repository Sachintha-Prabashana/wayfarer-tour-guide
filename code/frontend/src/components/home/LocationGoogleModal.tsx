import React from 'react'
import { Link } from 'react-router-dom'
import { 
  X, 
  MapPin, 
  Navigation, 
  Compass, 
  Clock, 
  Calendar, 
  ArrowUpRight,
  Plane
} from 'lucide-react'
import type { DestinationHotspot } from '@/data/heroSlidesData'
import { PUBLIC_ROUTES } from '@/routes/routePaths'

interface LocationGoogleModalProps {
  hotspot: DestinationHotspot | null
  onClose: () => void
}

export const LocationGoogleModal: React.FC<LocationGoogleModalProps> = ({ hotspot, onClose }) => {
  if (!hotspot) return null

  // Google Maps and Google Earth external URLs
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=Bandaranaike+International+Airport&destination=${encodeURIComponent(hotspot.googleMapsPlaceQuery)}`
  const googleEarthUrl = `https://earth.google.com/web/search/${encodeURIComponent(hotspot.googleEarthQuery)}`
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(hotspot.googleMapsEmbedQuery)}&t=k&z=14&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl rounded-3xl bg-[#111613]/95 border border-white/15 shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-white/20 flex items-center justify-center text-white/90">
              <MapPin className="w-4 h-4 stroke-[1.75]" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {hotspot.name}
              </h3>
              <p className="text-xs text-slate-400 font-light">
                {hotspot.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Interactive Google Maps Satellite / 3D Window */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-inner">
            <iframe
              title={`Google Map Satellite view of ${hotspot.name}`}
              src={googleMapsEmbedUrl}
              className="w-full h-full border-0 filter contrast-[1.08]"
              loading="lazy"
              allowFullScreen
            />

            {/* Floating Map Watermark Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-black/75 border border-white/15 text-[11px] text-white/90 backdrop-blur-md font-mono flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Google Maps Satellite Telemetry</span>
            </div>
          </div>

          {/* Action Links Bar: Google Maps GPS + Google Earth 3D Flyover */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Google Earth 3D Flyover Button */}
            <a
              href={googleEarthUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition group"
            >
              <div className="flex items-center gap-2.5">
                <Plane className="w-4 h-4 stroke-[1.75] text-white/80 group-hover:rotate-12 transition-transform" />
                <span>Launch 3D Flight in Google Earth</span>
              </div>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75] text-slate-400 group-hover:text-white transition" />
            </a>

            {/* Google Maps GPS Driving Directions */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition group"
            >
              <div className="flex items-center gap-2.5">
                <Navigation className="w-4 h-4 stroke-[1.75] text-white/80" />
                <span>Get GPS Directions on Google Maps</span>
              </div>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75] text-slate-400 group-hover:text-white transition" />
            </a>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-300 leading-relaxed font-light">
            {hotspot.description}
          </p>

          {/* Location Key Specs Grid (Monochrome Outline Icons) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Elevation</span>
              </div>
              <div className="text-sm font-semibold text-white">
                {hotspot.elevation}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Clock className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>From Airport</span>
              </div>
              <div className="text-sm font-semibold text-white">
                {hotspot.driveTimeFromAirport}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Calendar className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Best Season</span>
              </div>
              <div className="text-sm font-semibold text-white">
                {hotspot.bestSeason}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-5 sm:p-6 border-t border-white/10 bg-black/40 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
          >
            Close Details
          </button>

          <Link
            to={PUBLIC_ROUTES.TOURS}
            onClick={onClose}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-xs hover:bg-slate-200 transition shadow-lg shadow-white/10"
          >
            <span>Explore Tours Featuring {hotspot.name}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2]" />
          </Link>
        </div>

      </div>
    </div>
  )
}
