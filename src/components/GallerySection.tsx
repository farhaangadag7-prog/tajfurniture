import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { TAJ_BUSINESS, TAJ_GALLERY } from '../data/tajBusiness';
import { buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % TAJ_GALLERY.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + TAJ_GALLERY.length) % TAJ_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? TAJ_GALLERY[selectedIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#EAE4D7]/45 border-b border-[#1C1713]/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E5245]">
              Gallery &amp; Interiors
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#1C1713] text-balance">
              Spaces shaped by natural grain &amp; calm proportions.
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#4A3F35] max-w-md leading-relaxed">
            Explore living ensembles, solid wood bedrooms, dining spaces, and workshop joinery from Taj Furniture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-[250px] sm:auto-rows-[270px]">
          {TAJ_GALLERY.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`View gallery photo: ${item.title}`}
              className={`group relative overflow-hidden bg-[#DFD6C5] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1713] ${item.spanClass}`}
            >
              <SafeImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1C1713]/80 via-[#1C1713]/15 to-transparent opacity-85 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-250 flex flex-col justify-between p-5 sm:p-6"
                aria-hidden="true"
              >
                <div className="flex justify-end">
                  <span className="w-9 h-9 bg-[#EBE3D2]/90 text-[#1C1713] flex items-center justify-center">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EBE3D2]">
                    {item.category}
                  </p>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 bg-[#1C1713]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedIndex(null);
            }
          }}
        >
          <div className="relative w-full max-w-5xl bg-[#1C1713] border border-white/15 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#EBE3D2]">
                  {activeItem.category}
                </p>
                <h3 id="gallery-lightbox-title" className="text-base font-semibold text-white">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 text-[#EBE3D2] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] max-h-[68vh] w-full bg-[#120F0C]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + TAJ_GALLERY.length) % TAJ_GALLERY.length
                  )
                }
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#1C1713]/80 text-white hover:bg-[#1C1713] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % TAJ_GALLERY.length)
                }
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#1C1713]/80 text-white hover:bg-[#1C1713] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <p className="text-sm text-[#EBE3D2]/85">{activeItem.caption}</p>

              <a
                href={buildWhatsAppUrl(
                  TAJ_BUSINESS.whatsappDigits,
                  `Hello Taj Furniture, I saw "${activeItem.title}" in your gallery and would like to enquire about a similar piece.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#EBE3D2] text-[#1C1713] hover:bg-white text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
