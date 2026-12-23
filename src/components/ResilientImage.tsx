import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Health & Wealth Journey',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E9F1E2] via-[#F2EDE2] to-[#E0EAD8] p-6 text-center text-[#1F5C43] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#1F5C43]">
          <Leaf className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="font-display text-base font-medium text-[#142D22]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
