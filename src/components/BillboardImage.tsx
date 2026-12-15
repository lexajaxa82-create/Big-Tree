import { useState } from 'react';

interface BillboardImageProps {
  src: string;
  alt: string;
  subtitle?: string;
  className?: string;
}

export function BillboardImage({ src, alt, subtitle, className = '' }: BillboardImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-bsn-teal-soft via-light-surface-container-low to-bigtree-green-soft flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary mb-2">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            tv_gen
          </span>
        </div>
        <p className="font-headline text-title-sm text-light-on-surface">{alt}</p>
        {subtitle ? (
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1">{subtitle}</p>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
