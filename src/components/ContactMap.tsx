import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Minus, Navigation, Plus } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/institutionalData';
import { Language } from '../types/institutional';

interface ContactMapProps {
  lang: Language;
}

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const GoogleMapContent: React.FC<{ lang: Language }> = ({ lang }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={INSTITUTION_INFO.coordinates}
      defaultZoom={15}
      gestureHandling="cooperative"
      disableDefaultUI={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={INSTITUTION_INFO.coordinates}
        onClick={() => setInfoOpen(true)}
        title={INSTITUTION_INFO.shortTitle[lang]}
      >
        <Pin background="#C71511" borderColor="#03409B" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={240}>
          <div className="p-1 text-[#263449]">
            <p className="font-bold text-xs text-[#03409B] mb-1">
              {INSTITUTION_INFO.shortTitle[lang]}
            </p>
            <p className="text-[11px] leading-snug">{INSTITUTION_INFO.address[lang]}</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const ContactMap: React.FC<ContactMapProps> = ({ lang }) => {
  const [zoomScale, setZoomScale] = useState(1);
  const [selectedLandmark, setSelectedLandmark] = useState<'hq' | 'annex'>('hq');

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${INSTITUTION_INFO.coordinates.lat},${INSTITUTION_INFO.coordinates.lng}`;

  if (GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY.trim().length > 0) {
    return (
      <div className="rounded-xl overflow-hidden border border-[#E5EAF3] bg-white">
        <div className="h-[290px] w-full">
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            libraries={['marker']}
            language={lang === 'km' ? 'km' : 'en'}
            region="KH"
          >
            <GoogleMapContent lang={lang} />
          </APIProvider>
        </div>
        <div className="px-4 py-3 bg-[#F4F7FC] border-t border-[#E5EAF3] flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-[#263449]/70 tabular-nums">
            11.5564° N, 104.9282° E
          </span>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409B] hover:text-[#C71511]"
          >
            <span>{lang === 'km' ? 'បើកក្នុង Google Maps' : 'Open in Google Maps'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  // Interactive Institutional District Map when API key is not configured
  return (
    <div className="rounded-xl overflow-hidden border border-[#E5EAF3] bg-white">
      <div className="relative h-[290px] w-full bg-[#EDF2FA] overflow-hidden select-none">
        {/* Interactive District Vector Canvas */}
        <svg
          viewBox="0 0 600 320"
          className="w-full h-full transition-transform duration-200"
          style={{ transform: `scale(${zoomScale})`, transformOrigin: '50% 50%' }}
          role="img"
          aria-label={INSTITUTION_INFO.address[lang]}
        >
          {/* Urban City Blocks */}
          <rect width="600" height="320" fill="#EDF2FA" />
          <rect x="40" y="30" width="110" height="75" rx="6" fill="#E1E9F6" />
          <rect x="175" y="30" width="145" height="75" rx="6" fill="#E1E9F6" />
          <rect x="345" y="30" width="120" height="75" rx="6" fill="#D8E4F3" />
          <rect x="40" y="130" width="110" height="90" rx="6" fill="#E1E9F6" />
          <rect x="175" y="130" width="145" height="90" rx="6" fill="#FFFFFF" stroke="#03409B" strokeOpacity="0.22" strokeWidth="1.5" />
          <rect x="345" y="130" width="120" height="90" rx="6" fill="#E1E9F6" />
          <rect x="40" y="242" width="280" height="54" rx="6" fill="#E1E9F6" />
          <rect x="345" y="242" width="120" height="54" rx="6" fill="#E1E9F6" />

          {/* Tonle Bassac / Riverfront band on east */}
          <path d="M510 0 C500 100, 520 220, 505 320 L600 320 L600 0 Z" fill="#C7DCF7" />

          {/* Primary Avenues */}
          <line x1="0" y1="118" x2="508" y2="118" stroke="#FFFFFF" strokeWidth="10" />
          <line x1="0" y1="230" x2="508" y2="230" stroke="#FFFFFF" strokeWidth="8" />
          <line x1="162" y1="0" x2="162" y2="320" stroke="#FFFFFF" strokeWidth="12" />
          <line x1="332" y1="0" x2="332" y2="320" stroke="#FFFFFF" strokeWidth="9" />

          {/* Preah Norodom Blvd Highlight */}
          <line x1="162" y1="0" x2="162" y2="320" stroke="#03409B" strokeOpacity="0.18" strokeWidth="4" />

          {/* Campus Building Footprint */}
          <rect x="206" y="150" width="84" height="50" rx="4" fill="#03409B" fillOpacity="0.14" stroke="#03409B" strokeWidth="1.5" />

          {/* Street Labels */}
          <text x="168" y="22" fontSize="9" fill="#263449" opacity="0.65" fontWeight="600">
            Preah Norodom Blvd
          </text>
          <text x="352" y="114" fontSize="8.5" fill="#263449" opacity="0.6">
            St. 294 · Tonle Bassac
          </text>
          <text x="530" y="165" fontSize="9" fill="#03409B" opacity="0.65" fontWeight="600">
            Bassac River
          </text>
        </svg>

        {/* Interactive HQ Pin */}
        <button
          type="button"
          onClick={() => setSelectedLandmark('hq')}
          aria-label={INSTITUTION_INFO.shortTitle[lang]}
          className="absolute left-[41%] top-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none"
        >
          <span className="px-2.5 py-1 rounded bg-[#03409B] text-white text-[11px] font-bold shadow mb-1 whitespace-nowrap">
            {INSTITUTION_INFO.shortTitle[lang]}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border-2 border-white transition-transform ${
              selectedLandmark === 'hq' ? 'bg-[#C71511] scale-110' : 'bg-[#03409B]'
            }`}
          >
            <MapPin className="w-4 h-4 text-white" />
          </span>
        </button>

        {/* Interactive Annex Pin */}
        <button
          type="button"
          onClick={() => setSelectedLandmark('annex')}
          aria-label={lang === 'km' ? 'មជ្ឈមណ្ឌលសិក្សា ម.ស.ក' : 'M.S.K. Training Annex'}
          className="absolute left-[66%] top-[24%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus-visible:outline-none"
        >
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center shadow border-2 border-white transition-transform ${
              selectedLandmark === 'annex' ? 'bg-[#C71511] scale-110' : 'bg-[#123C83]'
            }`}
          >
            <Navigation className="w-3.5 h-3.5 text-white" />
          </span>
        </button>

        {/* Zoom Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 bg-white border border-[#E5EAF3] rounded-lg p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setZoomScale((z) => Math.min(z + 0.15, 1.45))}
            aria-label={lang === 'km' ? 'ពង្រីកផែនទី' : 'Zoom in'}
            className="w-8 h-8 rounded flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoomScale((z) => Math.max(z - 0.15, 0.9))}
            aria-label={lang === 'km' ? 'បង្រួមផែនទី' : 'Zoom out'}
            className="w-8 h-8 rounded flex items-center justify-center text-[#263449] hover:bg-[#F4F7FC]"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Location Info Box */}
        <div className="absolute bottom-3 left-3 right-14 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-xs border border-[#E5EAF3] rounded-lg px-3.5 py-2.5 shadow-sm">
          <p className="text-xs font-bold text-[#03409B]">
            {selectedLandmark === 'hq'
              ? INSTITUTION_INFO.fullName[lang]
              : lang === 'km'
              ? 'មជ្ឈមណ្ឌលសិក្សា និងបណ្ណាល័យ ម.ស.ក'
              : 'M.S.K. Training Annex & Library'}
          </p>
          <p className="text-[11px] text-[#263449]/75 mt-0.5 leading-snug">
            {INSTITUTION_INFO.address[lang]}
          </p>
        </div>
      </div>

      <div className="px-4 py-3 bg-[#F4F7FC] border-t border-[#E5EAF3] flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-[#263449]/70 tabular-nums">
          11.5564° N, 104.9282° E
        </span>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#03409B] hover:text-[#C71511]"
        >
          <span>{lang === 'km' ? 'បើកក្នុង Google Maps' : 'Open in Google Maps'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
