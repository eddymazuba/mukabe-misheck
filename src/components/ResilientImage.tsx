import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161B26] via-[#121620] to-[#0B0E14] p-6 text-center text-[#9CA3AF] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="mb-3 h-7 w-7 stroke-[1.5] text-[#F97316]" aria-hidden="true" />
        <p className="font-serif text-lg font-semibold text-white">{title || alt}</p>
        <p className="mt-1 text-xs text-[#9CA3AF]">Misheck Justin Mukabe Studio</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#131822] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
