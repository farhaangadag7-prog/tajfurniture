import React from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { TAJ_BUSINESS } from '../data/tajBusiness';
import { buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { WhatsAppIcon } from './WhatsAppIcon';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    TAJ_BUSINESS.whatsappDigits,
    'Hello Taj Furniture, I would like to connect regarding your furniture and services.'
  );

  return (
    <footer className="bg-[#1C1713] text-[#F6F3EC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="text-lg font-semibold tracking-[0.16em] uppercase text-white"
            >
              TAJ FURNITURE
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#EBE3D2]/80 max-w-sm">
              Handcrafted solid wood furniture, custom woodwork, and kitchen cabinet repair serving Corlim, Old Goa, and homes across Goa.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EBE3D2] text-[#1C1713] hover:bg-white text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={TAJ_BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 text-[#F6F3EC] hover:border-[#EBE3D2] text-xs font-medium tracking-[0.06em] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{TAJ_BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#EBE3D2]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EBE3D2]/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#EBE3D2]">
              Showroom &amp; Hours
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#EBE3D2]/80">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#EBE3D2] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{TAJ_BUSINESS.fullAddress}</span>
              </p>
              <p className="tabular-nums">
                Hours: {TAJ_BUSINESS.hoursDisplay} ({TAJ_BUSINESS.hoursDays})
              </p>
              <a
                href={TAJ_BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#EBE3D2] hover:text-white border-b border-[#EBE3D2]/40 pb-0.5"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#EBE3D2]/65">
          <p>© {new Date().getFullYear()} Taj Furniture, Corlim, Old Goa. All rights reserved.</p>
          <p>{TAJ_BUSINESS.ratingDisplay} · Direct Showroom &amp; Workshop</p>
        </div>
      </div>
    </footer>
  );
}
