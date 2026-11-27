import { MessageCircle } from 'lucide-react';
import { SITE_INFO, getWhatsAppUrl } from '../data/content';

/**
 * Small, minimal floating WhatsApp button at the bottom right
 * styled with a deep forest green outline.
 */
export default function FloatingWhatsApp() {
  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 h-12 bg-[#FAF8F3]/95 backdrop-blur-sm border border-[#1F3D2B] text-[#1F3D2B] hover:bg-[#1F3D2B] hover:text-[#FAF8F3] transition-colors duration-200 whitespace-nowrap"
    >
      <MessageCircle className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium uppercase tracking-[0.1em]">
        WhatsApp
      </span>
    </a>
  );
}
