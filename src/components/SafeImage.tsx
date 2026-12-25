import React, { useState } from 'react';
import { CornerFiligree } from './Ornaments';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-[#0E3B2E] bg-jaali-dark px-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <CornerFiligree position="tl" color="#DFC282" />
        <CornerFiligree position="tr" color="#DFC282" />
        <CornerFiligree position="bl" color="#DFC282" />
        <CornerFiligree position="br" color="#DFC282" />
        <div className="space-y-2">
          <p className="font-serif-display text-xl text-[#DFC282]">Noor Mehendi Studio</p>
          <p className="text-xs text-[#FBF8F1]/80">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
