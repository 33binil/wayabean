import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO, getWhatsAppUrl } from '../data/content';
import logo from '../assets/images/cropped_circle_logo.png';

/**
 * Sticky editorial top navigation bar.
 * Transparent over the full-screen Hero, transitioning to off-white with a
 * thin bottom border once scrolled.
 */
export default function Navbar({ isLoading = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and listen for Escape when mobile overlay is open
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isLoading ? 'pointer-events-none' : ''
        } ${
          scrolled
            ? 'bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#1F3D2B]/12 text-[#1F3D2B]'
            : 'bg-transparent border-b border-transparent text-[#FAF8F3]'
        }`}
      >
        <div className="w-full px-4 h-18 md:h-22 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            {!isLoading ? (
              <motion.div
                layoutId="wayabean-logo"
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-10 w-10 md:h-12 md:w-12 aspect-square shrink-0"
              >
                <img
                  src={logo}
                  alt={`${SITE_INFO.name} logo`}
                  className="h-full w-full object-contain"
                />
              </motion.div>
            ) : (
              <div
                className="h-10 w-10 md:h-12 md:w-12 aspect-square shrink-0 opacity-0"
                aria-hidden="true"
              />
            )}
          </a>

          {/* Zone 2: Primary Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-8 text-[15px] md:text-base font-normal tracking-[0.03em] transition-all duration-500 ${
              isLoading
                ? 'opacity-0 -translate-y-1 pointer-events-none'
                : 'opacity-100 translate-y-0 delay-300'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Outlined WhatsApp CTA (Desktop) + Mobile Menu Trigger */}
          <div
            className={`flex items-center shrink-0 transition-all duration-500 ${
              isLoading
                ? 'opacity-0 -translate-y-1 pointer-events-none'
                : 'opacity-100 translate-y-0 delay-300'
            }`}
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm tracking-[0.05em] uppercase border transition-colors duration-200 whitespace-nowrap shrink-0 ${
                scrolled
                  ? 'border-[#1F3D2B]/55 text-[#1F3D2B] hover:bg-[#1F3D2B] hover:text-[#FAF8F3]'
                  : 'border-[#FAF8F3]/75 text-[#FAF8F3] hover:bg-[#FAF8F3] hover:text-[#1F3D2B]'
              }`}
            >
              Order on WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-overlay"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 transition-opacity hover:opacity-75"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#FAF8F3] text-[#1F3D2B] flex flex-col justify-between px-4 py-5 md:hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between h-12">
              <a
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl font-medium tracking-[0.02em]"
              >
                {SITE_INFO.name}
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#1F3D2B]"
              >
                <X className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.35 }}
                  className="font-serif text-5xl font-normal tracking-tight text-[#1F3D2B] py-1.5 border-b border-[#1F3D2B]/12"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Bottom CTA & Location */}
            <div className="pt-6 border-t border-[#1F3D2B]/14 flex flex-col gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-4 text-sm uppercase tracking-[0.1em] bg-[#1F3D2B] text-[#FAF8F3] hover:bg-[#152A1D] transition-colors"
              >
                Order on WhatsApp
              </a>
              <p className="text-sm text-[#6B4A2F] tracking-[0.04em] text-center">
                {SITE_INFO.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
