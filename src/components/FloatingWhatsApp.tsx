import React from 'react';
import { TAJ_BUSINESS } from '../data/tajBusiness';
import { buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(
    TAJ_BUSINESS.whatsappDigits,
    'Hello Taj Furniture, I would like to enquire about your furniture.'
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Taj Furniture on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 bg-[#3E4234] text-[#F6F3EC] hover:bg-[#1C1713] shadow-lg border border-[#EBE3D2]/25 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1713]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
