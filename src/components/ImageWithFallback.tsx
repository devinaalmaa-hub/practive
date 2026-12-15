import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'PRactive Mentoring',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3B1C5A] via-[#4D2773] to-[#C6B7E2]/60 p-6 text-center text-[#F6F1E8] ${className}`}
      >
        <ImageOff className="h-7 w-7 text-[#E6B44C] mb-2" aria-hidden="true" />
        <p className="font-display text-sm font-semibold">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#F6F1E8]/75 max-w-[26ch]">{alt}</p>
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
