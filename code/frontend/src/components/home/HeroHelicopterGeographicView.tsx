import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Plane,
  Layers,
  Compass,
  Maximize2,
  Crosshair,
  X,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import type { HeroDestinationSlide } from '@/data/heroSlidesData';

interface HeroHelicopterGeographicViewProps {
  currentSlide: HeroDestinationSlide;
  onClose: () => void;
  onSelectSlide?: (index: number) => void;
}

interface DestinationCoords {
  lat: number;
  lng: number;
  zoom: number;
  name: string;
  peaks: { name: string; alt: string; lat: number; lng: number }[];
}

const DESTINATION_GEO_COORDS: Record<string, DestinationCoords> = {
  ella: {
    lat: 6.8667,
    lng: 81.0466,
    zoom: 14,
    name: 'Ella Central Highlands',
    peaks: [
      { name: 'Nine Arch Bridge', alt: '1,041m MSL', lat: 6.8768, lng: 81.0608 },
      { name: 'Ella Rock Summit', alt: '1,320m MSL', lat: 6.853, lng: 81.044 },
      { name: "Little Adam's Peak", alt: '1,141m MSL', lat: 6.8617, lng: 81.0592 },
      { name: 'Ravana Waterfall Gorge', alt: '1,050m MSL', lat: 6.8406, lng: 81.0544 },
    ],
  },
  sigiriya: {
    lat: 7.957,
    lng: 80.7603,
    zoom: 14,
    name: 'Sigiriya Cultural Basin',
    peaks: [
      { name: 'Lion Rock Monolith', alt: '349m Summit', lat: 7.957, lng: 80.7603 },
      { name: 'Pidurangala Peak', alt: '358m Summit', lat: 7.9672, lng: 80.7644 },
      { name: 'Royal Water Gardens', alt: '185m MSL', lat: 7.9555, lng: 80.754 },
    ],
  },
  kandy: {
    lat: 7.2906,
    lng: 80.6337,
    zoom: 14,
    name: 'Kandy Royal Basin',
    peaks: [
      { name: 'Temple of the Tooth', alt: '500m MSL', lat: 7.2936, lng: 80.6413 },
      { name: 'Kandy Lake Center', alt: '495m MSL', lat: 7.2906, lng: 80.6387 },
      { name: 'Hanthana Mountain Range', alt: '1,240m MSL', lat: 7.255, lng: 80.627 },
    ],
  },
  yala: {
    lat: 6.3639,
    lng: 81.5161,
    zoom: 13,
    name: 'Yala Wildlife Coastal Plains',
    peaks: [
      { name: 'Block 1 Safari Trail', alt: '35m MSL', lat: 6.372, lng: 81.52 },
      { name: 'Patanangala Coastal Rock', alt: '25m MSL', lat: 6.35, lng: 81.535 },
      { name: 'Buthawa Lagoon Estuary', alt: '12m MSL', lat: 6.34, lng: 81.5 },
    ],
  },
  galle: {
    lat: 6.0328,
    lng: 80.2168,
    zoom: 15,
    name: 'Galle Fort Oceanfront Peninsula',
    peaks: [
      { name: 'Flag Rock Bastion', alt: '18m MSL', lat: 6.027, lng: 80.217 },
      { name: 'Galle Lighthouse Point', alt: '22m MSL', lat: 6.0255, lng: 80.2185 },
      { name: 'Dutch Reformed Church', alt: '15m MSL', lat: 6.0315, lng: 80.216 },
    ],
  },
};

export const HeroHelicopterGeographicView: React.FC<HeroHelicopterGeographicViewProps> = ({
  currentSlide,
  onClose,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [mapLayer, setMapLayer] = useState<'satellite' | 'topo'>('satellite');
  const [altitudeMode, setAltitudeMode] = useState<'low' | 'scenic' | 'high' | 'island'>('scenic');
  const [selectedPeak, setSelectedPeak] = useState<{
    name: string;
    alt: string;
    lat: number;
    lng: number;
  } | null>(null);

  const geoData = DESTINATION_GEO_COORDS[currentSlide.id] || DESTINATION_GEO_COORDS.ella;

  // Initialize and update Leaflet interactive map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [geoData.lat, geoData.lng],
        zoom: geoData.zoom,
        zoomControl: false,
        attributionControl: false,
      });

      // Add high-resolution Esri World Imagery (Satellite)
      const satelliteLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 },
      );
      satelliteLayer.addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    map.flyTo([geoData.lat, geoData.lng], geoData.zoom, { duration: 1.8 });

    // Clean existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    // Add Helicopter Flight Path Corridor
    const flightPoints: [number, number][] = [
      [geoData.lat - 0.04, geoData.lng - 0.05],
      [geoData.lat, geoData.lng],
      [geoData.lat + 0.04, geoData.lng + 0.04],
    ];

    const flightLine = L.polyline(flightPoints, {
      color: '#ffffff',
      weight: 2,
      opacity: 0.6,
      dashArray: '6, 8',
    });
    flightLine.addTo(map);

    // Add Geographical Landmark Pins
    geoData.peaks.forEach((peak) => {
      const icon = L.divIcon({
        className: 'custom-geo-pin',
        html: `
          <div style="position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer;">
            <div style="width: 14px; height: 14px; border-radius: 50%; background: #ffffff; border: 2px solid #000; box-shadow: 0 0 12px rgba(255,255,255,0.9);"></div>
            <div style="position: absolute; top: 18px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.85); color: #fff; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: bold; white-space: nowrap; border: 1px solid rgba(255,255,255,0.25); pointer-events: none;">
              ${peak.name} • ${peak.alt}
            </div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      const marker = L.marker([peak.lat, peak.lng], { icon });
      marker.on('click', () => {
        setSelectedPeak(peak);
        map.flyTo([peak.lat, peak.lng], 16, { duration: 1.2 });
      });
      marker.addTo(map);
    });
  }, [currentSlide.id, geoData]);

  // Handle Layer Switcher
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    if (mapLayer === 'satellite') {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19 },
      ).addTo(map);
    } else {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 13 },
      ).addTo(map);
    }
  }, [mapLayer]);

  // Handle Altitude Mode / Zoom adjustments
  const handleAltitudeChange = (mode: 'low' | 'scenic' | 'high' | 'island') => {
    setAltitudeMode(mode);
    const map = mapInstanceRef.current;
    if (!map) return;

    let targetZoom = geoData.zoom;
    if (mode === 'low') targetZoom = 16;
    if (mode === 'scenic') targetZoom = 14;
    if (mode === 'high') targetZoom = 11;
    if (mode === 'island') targetZoom = 8;

    map.flyTo([geoData.lat, geoData.lng], targetZoom, { duration: 1.5 });
  };

  const googleEarthUrl = `https://earth.google.com/web/search/${encodeURIComponent(currentSlide.title + ' Sri Lanka')}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(geoData.lat + ',' + geoData.lng)}`;

  return (
    <div className="absolute inset-0 z-30 bg-slate-950 flex flex-col justify-between overflow-hidden animate-in fade-in duration-300">
      {/* 1. Full-Screen Interactive Leaflet Satellite & Topo Map */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing"
      />

      {/* 2. Top Helicopter Flight Header & Telemetry Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 sm:pt-6">
        <div className="p-3 sm:p-4 rounded-2xl bg-black/80 border border-white/20 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-3 text-white">
          {/* Flight Callout */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl border border-white/30 flex items-center justify-center bg-white/10">
              <Plane className="w-4 h-4 stroke-[1.75] text-white" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-wider uppercase text-white flex items-center gap-2">
                <span>Helicopter Aerial Recon: {currentSlide.title}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                {geoData.name} • GPS: {geoData.lat.toFixed(4)}°N, {geoData.lng.toFixed(4)}°E
              </div>
            </div>
          </div>

          {/* Real-Time Flight Telemetry Indicators */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-mono text-slate-300 border-x border-white/15 px-6">
            <div>
              <span className="text-[10px] text-slate-500 block">ALTITUDE</span>
              <span className="font-bold text-white">
                {altitudeMode === 'low'
                  ? '1,500 FT'
                  : altitudeMode === 'scenic'
                    ? '3,500 FT'
                    : altitudeMode === 'high'
                      ? '8,000 FT'
                      : '25,000 FT'}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">AIRSPEED</span>
              <span className="font-bold text-white">92 KTS</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">HEADING</span>
              <span className="font-bold text-white">
                {currentSlide.helicopterTelemetry.heading}
              </span>
            </div>
          </div>

          {/* Top Actions: Google Earth 3D + Exit View */}
          <div className="flex items-center gap-2">
            <a
              href={googleEarthUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition"
              title="Launch 3D Flight in Google Earth"
            >
              <ExternalLink className="w-3.5 h-3.5 stroke-[1.75]" />
              <span className="hidden sm:inline">Google Earth 3D</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold transition cursor-pointer shadow-lg"
            >
              <X className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Exit Aerial View</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Center Cockpit HUD Flight Telemetry Crosshair Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/15 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full border border-white/80" />
          <div className="absolute w-full h-[1px] bg-white/15" />
          <div className="absolute h-full w-[1px] bg-white/15" />
          <div className="absolute top-2 text-[10px] font-mono text-white/50">N 000°</div>
          <div className="absolute bottom-2 text-[10px] font-mono text-white/50">S 180°</div>
        </div>
      </div>

      {/* 4. Selected Peak Details Glass Card */}
      {selectedPeak && (
        <div className="absolute top-24 left-6 z-20 max-w-sm p-4 rounded-2xl bg-black/85 border border-white/20 backdrop-blur-xl text-white shadow-2xl animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-white/15">
            <div className="flex items-center gap-2">
              <Crosshair className="w-4 h-4 stroke-[1.75] text-white" />
              <span className="text-xs font-bold uppercase tracking-wide">{selectedPeak.name}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPeak(null)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="py-2.5 space-y-1.5 text-xs text-slate-300">
            <div>
              Elevation: <strong className="text-white">{selectedPeak.alt}</strong>
            </div>
            <div>
              Coordinates:{' '}
              <span className="font-mono text-slate-400">
                {selectedPeak.lat.toFixed(4)}°N, {selectedPeak.lng.toFixed(4)}°E
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/15 flex items-center gap-2">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPeak.lat},${selectedPeak.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold transition"
            >
              <Navigation className="w-3 h-3 stroke-[1.75]" />
              <span>GPS Navigate</span>
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white text-slate-950 text-[11px] font-bold transition"
            >
              <Maximize2 className="w-3 h-3 stroke-[1.75]" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      )}

      {/* 5. Bottom Flight Altitude & Layer Controls */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-6">
        <div className="p-3 sm:p-4 rounded-2xl bg-black/80 border border-white/20 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-4 text-white">
          {/* Altitude Level Selector (Stepped Zoom Flight) */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">
              Flight Altitude:
            </span>
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => handleAltitudeChange('low')}
                className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  altitudeMode === 'low'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                1,500 ft (Low)
              </button>
              <button
                type="button"
                onClick={() => handleAltitudeChange('scenic')}
                className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  altitudeMode === 'scenic'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                3,500 ft (Scenic)
              </button>
              <button
                type="button"
                onClick={() => handleAltitudeChange('high')}
                className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  altitudeMode === 'high'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                8,000 ft (Regional)
              </button>
              <button
                type="button"
                onClick={() => handleAltitudeChange('island')}
                className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  altitudeMode === 'island'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Whole Island
              </button>
            </div>
          </div>

          {/* Layer Mode: Satellite Orthophoto vs. Topographic Shaded Relief */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => setMapLayer('satellite')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  mapLayer === 'satellite'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Satellite Aerial</span>
              </button>
              <button
                type="button"
                onClick={() => setMapLayer('topo')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  mapLayer === 'topo'
                    ? 'bg-white text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Topographic Relief</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
