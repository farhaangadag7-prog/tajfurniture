import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, TAJ_BUSINESS } from '../data/tajBusiness';
import { buildWhatsAppUrl } from '../utils/furnitureCatalog';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const whatsappHref = buildWhatsAppUrl(
    TAJ_BUSINESS.whatsappDigits,
    'Hello Taj Furniture! I explored your website and would like to enquire about your furniture collection.'
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full min-h-[680px] h-[100svh] max-h-[960px] overflow-hidden bg-[#231C16]"
    >
      {/* Parallax architectural living room photograph */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src={HERO_IMAGE}
          alt="Taj Furniture curated living room with curved oatmeal boucle sofa, round oak coffee table, glowing travertine globe lamp, and fluted wood wall"
          loading="eager"
          fallbackTitle="Taj Furniture Showroom"
          className="w-full h-full object-cover object-[22%_center] md:object-center"
        />
      </motion.div>

      {/* Measured contrast scrims preserving warm sunlit right composition while ensuring 4.5:1+ text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1C1713]/72 via-[#1C1713]/32 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#1C1713]/68 via-transparent to-[#1C1713]/35"
        aria-hidden="true"
      />

      {/* Architectural Foreground Composition matching reference */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-10 h-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-10 sm:pb-14 flex flex-col justify-between"
      >
        {/* Upper-to-mid stepped typographic centerpiece */}
        <div className="my-auto pt-4 sm:pt-8">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#EBE3D2] mb-3 sm:mb-4"
          >
            Taj Furniture · Corlim, Old Goa
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-white font-semibold uppercase tracking-[-0.03em] leading-[0.88] select-none max-w-[18ch] sm:max-w-none"
          >
            <span className="block text-[clamp(2.85rem,9vw,7.1rem)] drop-shadow-[0_6px_28px_rgba(20,14,10,0.35)]">
              FURNITURE
            </span>
            <span className="block pl-[8%] sm:pl-[14%] text-[clamp(2.15rem,5.2vw,4.35rem)] mt-1 sm:mt-2 drop-shadow-[0_4px_20px_rgba(20,14,10,0.4)]">
              THAT
            </span>
            <span className="block pl-[3%] sm:pl-[8%] text-[clamp(2.15rem,5.2vw,4.35rem)] mt-1 drop-shadow-[0_4px_20px_rgba(20,14,10,0.4)]">
              FITS YOU
            </span>
          </motion.h1>

          {/* Left editorial description + Dual CTA buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-10 max-w-md pl-0 sm:pl-[8%]"
          >
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#F7F4ED]/92 max-w-[34ch]">
              We craft comfort, enduring woodwork and character through timeless furniture design.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#EBE3D2] text-[#1C1713] hover:bg-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Our Collection</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1C1713]/65 backdrop-blur-sm border border-[#F7F4ED]/35 text-[#F7F4ED] hover:bg-[#1C1713]/90 hover:border-[#EBE3D2] text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBE3D2]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#EBE3D2]" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom-right architectural micro-caption offset clear of floating WhatsApp CTA */}
        <div className="flex items-end justify-between gap-4 pt-4 sm:pr-44">
          <a
            href={TAJ_BUSINESS.phoneHref}
            className="text-xs tracking-[0.12em] uppercase text-[#EBE3D2]/90 hover:text-white transition-colors"
          >
            Showroom · {TAJ_BUSINESS.phoneDisplay}
          </a>

          <p className="hidden sm:block text-right text-[11px] font-medium tracking-[0.16em] uppercase leading-snug text-[#F7F4ED]/88">
            FIND A PIECE THAT{' '}
            <br />
            FITS YOUR SPACE
          </p>
        </div>
      </motion.div>
    </section>
  );
}
