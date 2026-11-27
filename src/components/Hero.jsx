import { motion } from 'motion/react';
import { HERO_CONTENT, SITE_INFO, getWhatsAppUrl } from '../data/content';
import HeroMedia from './HeroMedia';

/**
 * Full-screen editorial Hero section.
 * Delegates background visuals entirely to <HeroMedia /> so media can be
 * swapped to video or scroll-frame sequences cleanly later.
 */
export default function Hero() {
  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#152A1D] text-[#FAF8F3]"
    >
      {/* Isolated Media Layer */}
      <HeroMedia />

      {/* Measured Dark Overlay Scrim for Calm Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0E1E14]/55 via-[#0E1E14]/38 to-[#0E1E14]/70"
        aria-hidden="true"
      />

      {/* Editorial Copy */}
      <div className="relative z-10 w-full px-4 pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.26em] text-[#E6D5B8] mb-6">
            {HERO_CONTENT.label}
          </p>

          <h1 className="font-serif font-normal text-5xl sm:text-7xl md:text-[5.5rem] leading-[1.04] tracking-[-0.01em] text-[#FAF8F3]">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-6 text-lg sm:text-xl md:text-2xl font-normal leading-relaxed text-[#FAF8F3]/95 max-w-2xl tracking-[0.01em]">
            {HERO_CONTENT.subline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] bg-[#FAF8F3] text-[#1F3D2B] hover:bg-[#EFEAE0] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {HERO_CONTENT.primaryCta}
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] border border-[#FAF8F3]/75 text-[#FAF8F3] hover:bg-[#FAF8F3]/12 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 text-[#FAF8F3]/85 hover:text-[#FAF8F3] transition-colors"
      >
        <span className="text-xs uppercase tracking-[0.24em]">Scroll</span>
        <span className="relative block w-px h-10 bg-[#FAF8F3]/30 overflow-hidden">
          <motion.span
            aria-hidden="true"
            animate={{ y: ['-100%', '100%'] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#E6D5B8]"
          />
        </span>
      </a>
    </section>
  );
}
