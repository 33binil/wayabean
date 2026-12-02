import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { HERO_CONTENT, SITE_INFO, getWhatsAppUrl } from '../data/content';
import HeroMedia from './HeroMedia';

const TEXT_EASE = [0.22, 1, 0.36, 1];

/**
 * Full-screen editorial Hero section with scroll-triggered video playback:
 * 1. `idle`: Video stands ready full-screen on frame 0 with a visually prominent
 *    animated scroll cue inviting the user to scroll.
 * 2. `playing`: The moment the user attempts to scroll (wheel, touch swipe,
 *    arrow/space key, or tapping the scroll indicator), the video starts playing
 *    while holding the viewport cleanly on the Hero.
 * 3. `completed`: Once the video finishes, the dark atmospheric scrim deepens
 *    gently and the Hero typography + CTAs animate in smoothly. Full page
 *    scrolling unlocks immediately.
 */
export default function Hero() {
  const [stage, setStage] = useState('idle'); // 'idle' | 'playing' | 'completed'
  const stageRef = useRef(stage);
  const touchStartYRef = useRef(null);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const startPlayback = useCallback(() => {
    if (stageRef.current === 'idle') {
      setStage('playing');
    }
  }, []);

  const completeHero = useCallback(() => {
    setStage('completed');
  }, []);

  // Intercept the initial downward scroll attempt at the top of the page
  // so the Hero video plays cleanly before the user scrolls away.
  useEffect(() => {
    if (stage === 'completed') return undefined;

    const isAtHeroTop = () => window.scrollY <= 32;

    const handleWheel = (event) => {
      if (!isAtHeroTop()) return;
      if (event.deltaY > 0) {
        event.preventDefault();
        if (stageRef.current === 'idle') {
          startPlayback();
        }
      }
    };

    const handleTouchStart = (event) => {
      if (event.touches.length === 1) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event) => {
      if (!isAtHeroTop() || touchStartYRef.current === null) return;
      const currentY = event.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY;

      // User swiped up (attempting to scroll down)
      if (deltaY > 10) {
        event.preventDefault();
        if (stageRef.current === 'idle') {
          startPlayback();
        }
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
    };

    const handleKeyDown = (event) => {
      if (!isAtHeroTop()) return;
      const scrollKeys = ['ArrowDown', 'PageDown', 'Space', ' '];
      if (scrollKeys.includes(event.key) || scrollKeys.includes(event.code)) {
        event.preventDefault();
        if (stageRef.current === 'idle') {
          startPlayback();
        }
      }
    };

    // If user clicks a navbar anchor link (e.g. #products, #story), unlock immediately
    const handleHashChange = () => {
      if (window.location.hash && window.location.hash !== '#top') {
        completeHero();
      }
    };

    const handleAnchorClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href !== '#top') {
        completeHero();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [stage, startPlayback, completeHero]);

  const whatsappHref = getWhatsAppUrl(SITE_INFO.defaultWhatsAppMessage);
  const isCompleted = stage === 'completed';
  const isPlaying = stage === 'playing';
  const isIdle = stage === 'idle';

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative h-screen min-h-[640px] w-full flex flex-col justify-center overflow-hidden bg-[#152A1D] text-[#FAF8F3]"
    >
      {/* Isolated Full-Screen Responsive Video Layer */}
      <HeroMedia
        shouldPlay={isPlaying}
        hasCompleted={isCompleted}
        onVideoEnd={completeHero}
        onVideoError={completeHero}
      />

      {/* Atmospheric Dark Scrim — subtle while video plays, deeper for crisp text contrast after completion */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isCompleted ? 1 : isPlaying ? 0.25 : 0.45 }}
        transition={{ duration: 0.9, ease: TEXT_EASE }}
        className="absolute inset-0 bg-gradient-to-b from-[#0E1E14]/65 via-[#0E1E14]/45 to-[#0E1E14]/80 pointer-events-none"
      />

      {/* Editorial Copy — text pinned to the top, CTAs pinned to the bottom */}
      <div className="relative z-10 flex h-full w-full flex-col px-4 pt-28 pb-32 md:pb-36">
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              key="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.14,
                    delayChildren: 0.08,
                  },
                },
              }}
              className="flex w-full flex-1 flex-col"
            >
              <div className="max-w-4xl">
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.75, ease: TEXT_EASE },
                    },
                  }}
                  className="text-xs md:text-sm font-medium uppercase tracking-[0.26em] text-[#E6D5B8] mb-6"
                >
                  {HERO_CONTENT.label}
                </motion.p>

                <motion.h1
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.9, ease: TEXT_EASE },
                    },
                  }}
                  className="font-serif font-normal text-5xl sm:text-7xl md:text-[5.5rem] leading-[1.04] tracking-[-0.01em] text-[#FAF8F3]"
                >
                  {HERO_CONTENT.headline}
                </motion.h1>

                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.85, ease: TEXT_EASE },
                    },
                  }}
                  className="mt-6 text-lg sm:text-xl md:text-2xl font-normal leading-relaxed text-[#FAF8F3]/95 max-w-2xl tracking-[0.01em]"
                >
                  {HERO_CONTENT.subline}
                </motion.p>
              </div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: TEXT_EASE },
                  },
                }}
                className="mt-auto flex flex-wrap items-center justify-end gap-4 pt-10"
              >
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
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Visually Prominent Animated Scroll Indicator */}
      <AnimatePresence mode="wait">
        {isIdle && (
          <motion.button
            key="scroll-to-play"
            type="button"
            onClick={startPlayback}
            aria-label="Scroll to play Wayanad film"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: TEXT_EASE }}
            className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 px-6 py-3.5 bg-[#0E1E14]/45 backdrop-blur-sm border border-[#FAF8F3]/25 text-[#FAF8F3] hover:bg-[#0E1E14]/65 hover:border-[#E6D5B8]/60 transition-colors cursor-pointer"
          >
            {/* Animated Mouse / Scroll Capsule */}
            <span
              aria-hidden="true"
              className="relative flex justify-center w-6 h-10 rounded-full border-[1.5px] border-[#FAF8F3]/90"
            >
              <motion.span
                animate={{ y: [5, 19, 5], opacity: [1, 0.35, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-1.5 h-2.5 rounded-full bg-[#E6D5B8]"
              />
            </span>

            <span className="text-xs md:text-sm font-medium uppercase tracking-[0.26em] text-[#FAF8F3] whitespace-nowrap">
              Scroll to Begin
            </span>

            {/* Cascading Animated Downward Chevrons */}
            <span aria-hidden="true" className="flex flex-col items-center -mt-1.5">
              <motion.span
                animate={{ y: [0, 5, 0], opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="w-5 h-5 text-[#E6D5B8] stroke-[1.75]" />
              </motion.span>
              <motion.span
                animate={{ y: [0, 5, 0], opacity: [0.2, 0.85, 0.2] }}
                transition={{
                  duration: 1.4,
                  delay: 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="-mt-3"
              >
                <ChevronDown className="w-5 h-5 text-[#FAF8F3] stroke-[1.5]" />
              </motion.span>
            </span>
          </motion.button>
        )}

        {isPlaying && (
          <motion.button
            key="skip-video"
            type="button"
            onClick={completeHero}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#FAF8F3]/80 hover:text-[#FAF8F3] bg-[#0E1E14]/35 backdrop-blur-sm border border-[#FAF8F3]/20 transition-colors cursor-pointer"
          >
            Skip
          </motion.button>
        )}

        {isCompleted && (
          <motion.a
            key="scroll-to-story"
            href="#story"
            aria-label="Scroll to Our Story"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: TEXT_EASE }}
            className="absolute bottom-7 md:bottom-9 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#FAF8F3] hover:text-[#E6D5B8] transition-colors"
          >
            <span className="text-xs md:text-sm font-medium uppercase tracking-[0.24em] whitespace-nowrap">
              Scroll
            </span>

            <span className="relative block w-[1.5px] h-11 bg-[#FAF8F3]/30 overflow-hidden">
              <motion.span
                aria-hidden="true"
                animate={{ y: ['-100%', '100%'] }}
                transition={{
                  duration: 1.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-0 left-0 w-full h-1/2 bg-[#E6D5B8]"
              />
            </span>

            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 4, 0], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.45, repeat: Infinity, ease: 'easeInOut' }}
              className="-mt-1.5"
            >
              <ChevronDown className="w-5 h-5 text-[#E6D5B8] stroke-[1.75]" />
            </motion.span>
          </motion.a>
        )}
      </AnimatePresence>
    </section>
  );
}
