import { ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react';
import { CONTACT_CONTENT, SITE_INFO, getWhatsAppUrl } from '../data/content';
import FadeIn from './FadeIn';

/**
 * Contact invitation and minimal editorial Footer.
 */
export default function ContactFooter() {
  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-24 md:pt-36 pb-12 bg-[#F4F0E6] border-t border-[#1F3D2B]/12 text-[#1F3D2B]"
    >
      <div className="w-full px-4">
        {/* Primary Contact Block */}
        <FadeIn className="max-w-3xl">
          <p className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] text-[#9A7640] mb-5">
            {CONTACT_CONTENT.label}
          </p>

          <h2
            id="contact-heading"
            className="font-serif font-normal text-5xl sm:text-6xl md:text-[4.5rem] leading-[1.06] text-[#1F3D2B]"
          >
            {CONTACT_CONTENT.heading}
          </h2>

          <p className="mt-6 text-lg md:text-xl font-normal leading-relaxed text-[#6B4A2F] max-w-2xl">
            {CONTACT_CONTENT.subline}
          </p>

          <div className="mt-10">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] bg-[#1F3D2B] text-[#FAF8F3] hover:bg-[#152A1D] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>{CONTACT_CONTENT.whatsappCta}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        </FadeIn>

        {/* Quiet Contact Details Row */}
        <FadeIn delay={0.1}>
          <div className="mt-20 py-10 border-t border-b border-[#1F3D2B]/16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-[#9A7640] mb-3">
                Instagram
              </p>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-base md:text-lg text-[#1F3D2B] hover:text-[#6B4A2F] transition-colors"
              >
                <Instagram className="w-5 h-5 stroke-[1.5] text-[#6B4A2F]" aria-hidden="true" />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
            </div>

            <div>
              <p className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-[#9A7640] mb-3">
                Email
              </p>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-base md:text-lg text-[#1F3D2B] hover:text-[#6B4A2F] transition-colors"
              >
                <Mail className="w-5 h-5 stroke-[1.5] text-[#6B4A2F]" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>

            <div>
              <p className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-[#9A7640] mb-3">
                Origin
              </p>
              <p className="inline-flex items-center gap-2.5 text-base md:text-lg text-[#1F3D2B]">
                <MapPin className="w-5 h-5 stroke-[1.5] text-[#6B4A2F]" aria-hidden="true" />
                <span>{SITE_INFO.location}</span>
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Wordmark & Copyright */}
        <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <a
              href="#top"
              className="font-serif text-3xl font-medium tracking-[0.02em] text-[#1F3D2B]"
            >
              {SITE_INFO.name}
            </a>
            <span className="text-sm md:text-base tracking-[0.04em] text-[#6B4A2F]">
              {SITE_INFO.tagline}
            </span>
          </div>

          <p className="text-sm text-[#6B4A2F]">{SITE_INFO.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
