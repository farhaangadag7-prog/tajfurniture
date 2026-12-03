import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TAJ_BUSINESS, TAJ_SERVICES } from '../data/tajBusiness';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#EAE4D7]/55 border-b border-[#1C1713]/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E5245]">
              Verified Services
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#1C1713] text-balance">
              Manufacturing, custom woodwork &amp; cabinet care.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#4A3F35] max-w-md leading-relaxed">
            Every service is carried out directly by our Corlim team—from full-home furniture fabrication to precision kitchen cabinet repairs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TAJ_SERVICES.map((service, index) => {
            const whatsappHref = buildWhatsAppUrl(
              TAJ_BUSINESS.whatsappDigits,
              buildServiceEnquiryMessage(service.title)
            );

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#F6F3EC] border border-[#1C1713]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#DFD6C5]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#6E6254]">
                      <span className="font-semibold text-[#1C1713] tabular-nums">
                        {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.detail}</span>
                    </div>

                    <h3 className="mt-3 text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-[#1C1713]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#4A3F35]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#1C1713]/10 flex items-center justify-between gap-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#1C1713] hover:text-[#3E4234] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#3E4234]" />
                      <span>Book on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
