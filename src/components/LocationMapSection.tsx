import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { TAJ_BUSINESS } from '../data/tajBusiness';
import { buildWhatsAppUrl, getStoreOpenStatus } from '../utils/furnitureCatalog';
import { WhatsAppIcon } from './WhatsAppIcon';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

function ShowroomMapCanvas() {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const onFailure = () => setFallbackActive(true);
    window.addEventListener('gmp-auth-failure', onFailure);
    window.addEventListener('gmp-quota-exceeded', onFailure);
    return () => {
      window.removeEventListener('gmp-auth-failure', onFailure);
      window.removeEventListener('gmp-quota-exceeded', onFailure);
    };
  }, []);

  if (
    fallbackActive ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return <ShowroomMapFallback />;
  }

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] bg-[#EAE4D7]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={TAJ_BUSINESS.coordinates}
        defaultZoom={16}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%', minHeight: '380px' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={TAJ_BUSINESS.coordinates}
          title={TAJ_BUSINESS.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#1C1713"
            borderColor="#EBE3D2"
            glyphColor="#EBE3D2"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1C1713]">
              <p className="font-semibold text-sm">{TAJ_BUSINESS.name}</p>
              <p className="text-xs text-[#4A3F35] mt-1 leading-snug">
                {TAJ_BUSINESS.fullAddress}
              </p>
              <a
                href={TAJ_BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold underline text-[#1C1713]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function ShowroomMapFallback() {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] bg-[#EAE4D7]">
      <iframe
        title="Taj Furniture Corlim Goa Google Map"
        src="https://maps.google.com/maps?q=Taj+Furniture,+Ravalnath+Nagar,+Mangaddo,+Corlim,+Goa+403110&ll=15.5003058,73.9370099&z=16&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full min-h-[380px] lg:min-h-[480px] border-0"
        allowFullScreen
      />
    </div>
  );
}

export function LocationMapSection() {
  const [storeStatus, setStoreStatus] = useState(() => getStoreOpenStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStoreStatus(getStoreOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    TAJ_BUSINESS.whatsappDigits,
    'Hello Taj Furniture, I would like directions and showroom details for visiting your Corlim store.'
  );

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F6F3EC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E5245]">
              Visit Our Showroom
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#1C1713] text-balance">
              Find Taj Furniture in Corlim, Old Goa.
            </h2>
          </div>

          <a
            href={TAJ_BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1C1713] text-[#F6F3EC] hover:bg-[#3E4234] text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Get Directions</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map */}
          <div className="lg:col-span-7 border border-[#1C1713]/12 overflow-hidden min-h-[380px] lg:min-h-[480px]">
            {GOOGLE_MAPS_API_KEY ? (
              <APIProvider
                apiKey={GOOGLE_MAPS_API_KEY}
                libraries={['marker']}
                language="en"
                region="IN"
              >
                <ShowroomMapCanvas />
              </APIProvider>
            ) : (
              <ShowroomMapFallback />
            )}
          </div>

          {/* Showroom Contact & Hours Panel */}
          <div className="lg:col-span-5 bg-white border border-[#1C1713]/12 p-7 sm:p-10 flex flex-col justify-between">
            <div className="space-y-8">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6E6254]">
                  Showroom &amp; Workshop Address
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#3E4234] shrink-0 mt-0.5" aria-hidden="true" />
                  <address className="not-italic text-base leading-relaxed text-[#1C1713]">
                    <span className="block font-semibold">{TAJ_BUSINESS.name}</span>
                    <span className="block text-[#4A3F35]">{TAJ_BUSINESS.addressLine1}</span>
                    <span className="block text-[#4A3F35]">{TAJ_BUSINESS.addressLine2}</span>
                  </address>
                </div>
              </div>

              <div className="pt-6 border-t border-[#1C1713]/10">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6E6254]">
                  Direct Phone &amp; WhatsApp
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#3E4234] shrink-0" aria-hidden="true" />
                  <a
                    href={TAJ_BUSINESS.phoneHref}
                    className="text-lg font-semibold text-[#1C1713] hover:text-[#3E4234] transition-colors tabular-nums"
                  >
                    {TAJ_BUSINESS.phoneDisplay}
                  </a>
                </div>
                <p className="mt-1.5 pl-8 text-xs text-[#6E6254]">
                  Tap to call directly or message on WhatsApp for quick estimates.
                </p>
              </div>

              <div className="pt-6 border-t border-[#1C1713]/10">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6E6254]">
                  Opening Hours
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#3E4234] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-base font-semibold text-[#1C1713] tabular-nums">
                      {TAJ_BUSINESS.hoursDisplay}
                    </p>
                    <p className="text-sm text-[#4A3F35] mt-0.5">{TAJ_BUSINESS.hoursDays}</p>
                    <p
                      className={`mt-2 text-xs font-semibold tracking-[0.06em] uppercase ${
                        storeStatus.isOpen ? 'text-[#3E4234]' : 'text-[#7C4A2D]'
                      }`}
                    >
                      {storeStatus.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#1C1713]/10 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1C1713] text-[#F6F3EC] hover:bg-[#3E4234] text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={TAJ_BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#1C1713]/25 text-[#1C1713] hover:bg-[#EAE4D7] text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
