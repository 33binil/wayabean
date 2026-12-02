import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_CONTENT, SITE_INFO } from '../data/content';
import logo from '../assets/images/cropped_circle_logo.png';

const REVEAL_EASE = [0.22, 1, 0.36, 1];
const RING_RADIUS = 88;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Editorial brand preloader for Waya Bean.
 * Presents the circular crest centered over a deep Wayanad forest canvas,
 * waits for fonts and the opening hero visual, and then shrinks and glides
 * the logo seamlessly into its permanent top-left Navbar position via `layoutId`.
 */
export default function LoadingScreen({ isLoading, onComplete }) {
  const [progress, setProgress] = useState(0);

  // Lock page scroll while the loading overlay is active
  useEffect(() => {
    if (!isLoading) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLoading]);

  // Coordinate minimum editorial beat, font readiness, and hero image preload
  useEffect(() => {
    if (!isLoading) return undefined;

    let cancelled = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minDuration = prefersReducedMotion ? 550 : 1750;
    const maxTimeout = prefersReducedMotion ? 900 : 2500;
    const startTime = performance.now();

    let assetsReady = false;
    let rafId = 0;

    const fontReadyPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const posterPromise = new Promise((resolve) => {
      if (typeof Image === 'undefined' || !HERO_CONTENT?.media?.poster) {
        resolve();
        return;
      }
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = HERO_CONTENT.media.poster;
    });

    Promise.all([fontReadyPromise, posterPromise]).then(() => {
      assetsReady = true;
    });

    const fallbackTimer = window.setTimeout(() => {
      assetsReady = true;
    }, maxTimeout);

    const tick = (now) => {
      if (cancelled) return;

      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      // Ease out cubic for calm deceleration as progress approaches completion
      const easedTime = 1 - Math.pow(1 - timeRatio, 3);
      const targetProgress = assetsReady
        ? Math.min(100, Math.round(easedTime * 100))
        : Math.min(88, Math.round(easedTime * 88));

      setProgress(targetProgress);

      if (elapsed >= minDuration && assetsReady) {
        setProgress(100);
        window.setTimeout(() => {
          if (!cancelled) {
            onComplete();
          }
        }, prefersReducedMotion ? 80 : 180);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [isLoading, onComplete]);

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <>
      {/* Backdrop, golden ring, and editorial copy — fades out smoothly on completion */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="wayabean-loader-backdrop"
            role="status"
            aria-live="polite"
            aria-label="Loading Waya Bean"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: REVEAL_EASE }}
            className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-[#152A1D] px-6 text-[#FAF8F3]"
          >
            {/* Atmospheric radial mist depth matching the Wayanad hills palette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(39, 74, 53, 0.72) 0%, rgba(21, 42, 29, 0.94) 55%, rgba(14, 30, 20, 1) 100%)',
              }}
            />

            {/* Center Anchor matching the exact logo footprint */}
            <div className="relative z-10 flex h-32 w-32 sm:h-40 sm:w-40 items-center justify-center">
              {/* Top Origin Note */}
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 0.8, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.55, ease: REVEAL_EASE }}
                className="absolute bottom-full mb-10 sm:mb-12 whitespace-nowrap text-xs sm:text-sm tracking-[0.22em] text-[#E6D5B8]"
              >
                {SITE_INFO.location}
              </motion.p>

              {/* Outer static hairline halo */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.55, ease: REVEAL_EASE }}
                className="pointer-events-none absolute h-44 w-44 sm:h-52 sm:w-52 rounded-full border border-[#B08D57]/20"
              />

              {/* Animated golden progress ring */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 192 192"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: REVEAL_EASE }}
                className="pointer-events-none absolute h-44 w-44 sm:h-52 sm:w-52 -rotate-90"
              >
                <circle
                  cx="96"
                  cy="96"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(250, 248, 243, 0.1)"
                  strokeWidth="1"
                />
                <circle
                  cx="96"
                  cy="96"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#B08D57"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </motion.svg>

              {/* Editorial Title, Progress Bar & Enter Affordance below the crest */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.55, delay: 0.12, ease: REVEAL_EASE }}
                className="absolute top-full mt-10 sm:mt-12 flex w-72 sm:w-96 flex-col items-center text-center"
              >
                <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.02em] text-[#FAF8F3]">
                  {SITE_INFO.tagline}
                </h2>

                <p className="mt-2 flex items-center gap-2.5 text-xs sm:text-sm tracking-[0.08em] text-[#E6D5B8]/85 whitespace-nowrap">
                  <span>Pure Spices</span>
                  <span aria-hidden="true" className="text-[#B08D57]">
                    ·
                  </span>
                  <span>Estate Coffee</span>
                  <span aria-hidden="true" className="text-[#B08D57]">
                    ·
                  </span>
                  <span>Hill Tea</span>
                </p>

                {/* Minimal hairline progress bar + tabular percentage */}
                <div className="mt-6 flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="h-px w-28 sm:w-36 overflow-hidden bg-[#FAF8F3]/18"
                  >
                    <div
                      className="h-full origin-left bg-[#B08D57] transition-transform duration-150 ease-out"
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>
                  <span className="w-9 text-right text-xs font-medium tracking-[0.1em] text-[#E6D5B8]/85 tabular-nums">
                    {progress}%
                  </span>
                </div>

                {/* Subtle skip affordance for immediate entry */}
                <button
                  type="button"
                  onClick={onComplete}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center px-5 py-2 text-xs tracking-[0.18em] text-[#FAF8F3]/65 hover:text-[#FAF8F3] transition-colors cursor-pointer"
                >
                  Enter Site
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared-element Logo — unmounts immediately on completion to glide into Navbar */}
      {isLoading && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            layoutId="wayabean-logo"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: REVEAL_EASE }}
            className="h-32 w-32 sm:h-40 sm:w-40 aspect-square shrink-0"
          >
            <img
              src={logo}
              alt={`${SITE_INFO.name} crest`}
              className="h-full w-full object-contain drop-shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}
