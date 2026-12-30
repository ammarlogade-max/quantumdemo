import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Medical Facility',
  objectPosition = 'object-center',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-[#F4F8FC] to-[#E2E8F0] text-[#0B5CD6] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-[#E2E8F0] flex items-center justify-center mb-3">
          <Stethoscope className="w-7 h-7" strokeWidth={1.75} />
        </div>
        <span className="font-display font-semibold text-sm text-[#0F172A]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${objectPosition} ${className}`}
      loading="eager"
    />
  );
}
