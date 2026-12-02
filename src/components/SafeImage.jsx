import { useEffect, useRef, useState } from 'react';
import { Leaf } from 'lucide-react';

/**
 * Resilient image component with native lazy loading, async decoding,
 * smooth fade-in on load, and an editorial fallback so no broken image frame ever appears.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel = 'Waya Bean',
}) {
  const imgRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(loading === 'eager');

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else if (loading !== 'eager') {
      setIsLoaded(false);
    }
  }, [src, loading]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#1F3D2B]/60 ${className}`}
      >
        <Leaf className="w-6 h-6 mb-2 stroke-[1.25] text-[#B08D57]" aria-hidden="true" />
        <span className="font-serif text-sm tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  // Preserve any transform hover transitions passed via className while adding opacity fade-in
  const enhancedClassName = className.includes('transition-transform')
    ? className.replace('transition-transform', 'transition-[opacity,transform]')
    : `transition-opacity duration-500 ease-out ${className}`;

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${enhancedClassName} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
