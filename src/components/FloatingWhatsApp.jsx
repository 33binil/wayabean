import { MessageCircle } from 'lucide-react';
import { SITE_INFO, getWhatsAppUrl } from '../data/content';

/**
 * Small, minimal floating WhatsApp button at the bottom right
 * styled with a deep forest green outline.
 */
export default function FloatingWhatsApp({ visible = true }) {
  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 h-12 bg-[#FAF8F3]/95 backdrop-blur-sm border border-[#1F3D2B] text-[#1F3D2B] hover:bg-[#1F3D2B] hover:text-[#FAF8F3] transition-all duration-500 whitespace-nowrap ${
        visible
          ? 'opacity-100 translate-y-0 delay-500'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <MessageCircle className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium uppercase tracking-[0.1em]">
        WhatsApp
      </span>
    </a>
  );
}
