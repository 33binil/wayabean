import { WAYANAD_STRIP_CONTENT } from '../data/content';
import FadeIn from './FadeIn';
import SafeImage from './SafeImage';

/**
 * Full-width atmospheric landscape strip featuring one centered serif line.
 */
export default function WayanadStrip() {
  return (
    <section
      aria-label="Origin of Wayanad"
      className="relative min-h-[58vh] md:min-h-[68vh] flex items-center justify-center overflow-hidden bg-[#152A1D] text-[#FAF8F3]"
    >
      {/* Full-Bleed Western Ghats Image */}
      <div className="absolute inset-0" aria-hidden="true">
        <SafeImage
          src={WAYANAD_STRIP_CONTENT.image.src}
          alt={WAYANAD_STRIP_CONTENT.image.alt}
          fallbackLabel="Western Ghats, Wayanad"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Measured Dark Overlay */}
      <div
        className="absolute inset-0 bg-[#0E1E14]/52"
        aria-hidden="true"
      />

      {/* Centered Editorial Quote */}
      <div className="relative z-10 w-full px-4 py-24 text-center">
        <FadeIn className="max-w-5xl mx-auto">
          <span
            aria-hidden="true"
            className="block w-12 h-px bg-[#B08D57] mx-auto mb-8"
          />
          <p className="font-serif font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.15] tracking-[-0.005em] text-[#FAF8F3]">
            {WAYANAD_STRIP_CONTENT.quote}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
