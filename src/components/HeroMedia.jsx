import { HERO_CONTENT } from '../data/content';
import SafeImage from './SafeImage';

/**
 * HeroMedia — Isolated media backdrop for the full-screen Hero section.
 *
 * Kept intentionally separate so you can replace this static image later
 * with a looping ambient video or a scroll-driven frame sequence without
 * modifying Hero.jsx or any other part of the page.
 *
 * --- WHERE THE VIDEO GOES ---
 * To replace with a background video, swap the <SafeImage /> below with:
 *
 * <video
 *   className="h-full w-full object-cover object-center"
 *   autoPlay
 *   muted
 *   loop
 *   playsInline
 *   poster={HERO_CONTENT.media.src}
 * >
 *   <source src="/videos/wayanad-hills.webm" type="video/webm" />
 *   <source src="/videos/wayanad-hills.mp4" type="video/mp4" />
 * </video>
 *
 * Or mount a <canvas> here for a scroll-linked image sequence.
 */
export default function HeroMedia() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#152A1D]" aria-hidden="true">
      <SafeImage
        src={HERO_CONTENT.media.src}
        alt={HERO_CONTENT.media.alt}
        loading="eager"
        fallbackLabel="Wayanad, Kerala"
        className="h-full w-full object-cover object-center scale-[1.02]"
      />
    </div>
  );
}
