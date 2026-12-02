import { useEffect, useRef, useState } from 'react';
import { HERO_CONTENT } from '../data/content';
import SafeImage from './SafeImage';

// Automatically discover every .mp4 file present in src/assets/video/
const AVAILABLE_VIDEOS = import.meta.glob('/src/assets/video/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

/**
 * Pick the highest-priority existing video URL from an ordered preference list,
 * falling back to any other .mp4 present in src/assets/video/.
 */
function resolveVideoUrl(preferredPaths) {
  for (const path of preferredPaths) {
    if (AVAILABLE_VIDEOS[path]) {
      return AVAILABLE_VIDEOS[path];
    }
  }
  const anyExisting = Object.values(AVAILABLE_VIDEOS)[0];
  return anyExisting || null;
}

/**
 * HeroMedia — Full-screen responsive video backdrop for the Hero section.
 *
 * - Desktop & Tablet (>= 768px): prefers `wayabean_desktop_video.mp4`
 * - Mobile (< 768px): prefers `wayabean_mobile_video.mp4`
 * - Automatically falls back to any existing video in `src/assets/video/`
 *   (such as `wayabean_mobile_video_compressed.mp4`) if one of the two files
 *   hasn't been added yet.
 * - Renders the video's first frame immediately (paused) and begins playback
 *   strictly when `shouldPlay` turns true on user scroll.
 */
export default function HeroMedia({ shouldPlay, hasCompleted, onVideoEnd, onVideoError }) {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const [videoFailed, setVideoFailed] = useState(false);

  // Switch between mobile and desktop/tablet video on viewport resize
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleMediaChange = (event) => {
      setIsMobile(event.matches);
      setVideoFailed(false);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  const activeSrc = resolveVideoUrl(
    isMobile ? HERO_CONTENT.media.mobileVideos : HERO_CONTENT.media.desktopVideos
  );

  // Trigger playback strictly when user initiates scroll
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!shouldPlay || hasCompleted) return undefined;

    if (videoFailed || !videoEl || !activeSrc) {
      onVideoError?.();
      return undefined;
    }

    const attemptPlay = () => {
      try {
        if (videoEl.ended) {
          videoEl.currentTime = 0;
        }
      } catch {
        // Ignore seek errors before metadata is ready
      }

      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          onVideoError?.();
        });
      }
    };

    if (videoEl.readyState >= 2) {
      attemptPlay();
      return undefined;
    }

    videoEl.addEventListener('canplay', attemptPlay, { once: true });
    videoEl.load();
    return () => videoEl.removeEventListener('canplay', attemptPlay);
  }, [shouldPlay, hasCompleted, videoFailed, activeSrc, onVideoError]);

  // If user skips or jumps via navigation while playing, pause on current frame
  useEffect(() => {
    const videoEl = videoRef.current;
    if (hasCompleted && videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  }, [hasCompleted]);

  // Paint the opening frame cleanly while paused on initial load
  const handleLoadedData = (event) => {
    const videoEl = event.currentTarget;
    if (!shouldPlay && !hasCompleted && videoEl.paused) {
      try {
        videoEl.currentTime = 0.01;
      } catch {
        // Ignore if seeking is disallowed prior to playback
      }
    }
  };

  const handleError = () => {
    setVideoFailed(true);
    if (shouldPlay && !hasCompleted) {
      onVideoError?.();
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#152A1D]" aria-hidden="true">
      {!videoFailed && activeSrc ? (
        <video
          ref={videoRef}
          key={activeSrc}
          src={activeSrc}
          muted
          playsInline
          preload="auto"
          onLoadedData={handleLoadedData}
          onEnded={onVideoEnd}
          onError={handleError}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <SafeImage
          src={HERO_CONTENT.media.poster}
          alt={HERO_CONTENT.media.alt}
          loading="eager"
          fetchPriority="high"
          fallbackLabel="Wayanad, Kerala"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
      )}
    </div>
  );
}
