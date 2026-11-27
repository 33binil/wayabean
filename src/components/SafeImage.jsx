import { useState } from 'react';
import { Leaf } from 'lucide-react';

/**
 * Resilient image component with lazy loading and an editorial fallback
 * so no broken image frame ever appears.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel = 'Waya Bean',
}) {
  const [hasError, setHasError] = useState(false);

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

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
