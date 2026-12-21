import { useState } from 'react';
import { QrCode, TrendingUp, Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'hero' | 'desk' | 'qr';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackType = 'hero',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-light-surface-container-low text-light-on-surface-variant p-6 text-center ${className}`}
      >
        {fallbackType === 'qr' ? (
          <QrCode className="w-12 h-12 text-light-on-surface" aria-hidden="true" />
        ) : fallbackType === 'desk' ? (
          <Building2 className="w-12 h-12 text-light-secondary" aria-hidden="true" />
        ) : (
          <TrendingUp className="w-12 h-12 text-light-secondary" aria-hidden="true" />
        )}
        <span className="font-mono text-label-sm text-light-on-surface-variant">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
