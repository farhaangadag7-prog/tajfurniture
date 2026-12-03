import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { TAJ_BUSINESS } from '../data/tajBusiness';
import { buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const whatsappHref = buildWhatsAppUrl(
    TAJ_BUSINESS.whatsappDigits,
    'Hello Taj Furniture, I would like to visit your Corlim showroom and discuss custom furniture.'
  );

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F6F3EC] border-b border-[#1C1713]/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 overflow-hidden bg-[#EAE4D7] min-h-[340px] lg:min-h-[520px]"
          >
            <SafeImage
              src="/src/assets/images/workshop_craftsmanship_gallery_1796210249957.jpg"
              alt="Master artisan planing solid teak cabinet door in the Taj Furniture workshop in Corlim, Goa"
              fallbackTitle="Taj Furniture Craftsmanship"
              className="w-full h-full lg:h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E5245]">
                About Taj Furniture
              </p>

              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] leading-[1.12] text-[#1C1713] text-balance">
                Furniture built by hand in Corlim, Old Goa.
              </h2>

              <p className="mt-6 font-serif italic text-xl sm:text-2xl leading-relaxed text-[#4A3F35]">
                “Good woodwork settles naturally into a home—made to exact proportions, honest joinery, and Goan hospitality.”
              </p>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#4A3F35] max-w-[60ch]">
                Located at Ravalnath Nagar, Mangaddo in Corlim, Taj Furniture is both a neighborhood showroom and working woodwork manufacturer. Whether furnishing a new residence with sofas, solid wood beds, and dining tables or repairing kitchen cabinetry and custom storage, our team pairs dependable craft with prompt, courteous service.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#1C1713]/12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6E6254]">Location</p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1C1713]">
                    {TAJ_BUSINESS.shortLocation}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6E6254]">Showroom Hours</p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1C1713] tabular-nums">
                    {TAJ_BUSINESS.hoursDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6E6254]">Community Rating</p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1C1713] tabular-nums">
                    {TAJ_BUSINESS.ratingDisplay}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1713] text-[#F6F3EC] hover:bg-[#3E4234] text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Discuss Custom Order</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={TAJ_BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#1C1713]/25 text-[#1C1713] hover:bg-[#EAE4D7] text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{TAJ_BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
