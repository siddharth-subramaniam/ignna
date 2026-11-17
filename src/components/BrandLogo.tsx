import React from 'react';
import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'white' | 'terracotta';
  className?: string;
  showEmblem?: boolean;
}

export default function BrandLogo({
  variant = 'white',
  className = 'h-8 sm:h-9 w-auto',
  showEmblem = false,
}: BrandLogoProps) {
  const src = showEmblem
    ? variant === 'terracotta'
      ? '/images/ignna-logo-terracotta.png'
      : '/images/ignna-logo-white.png'
    : variant === 'terracotta'
    ? '/images/ignna-wordmark-terracotta.png'
    : '/images/ignna-wordmark-white.png';

  return (
    <div className="relative inline-flex items-center">
      <Image
        src={src}
        alt="ignna"
        width={showEmblem ? 120 : 140}
        height={showEmblem ? 160 : 48}
        className={`${className} object-contain transition-transform duration-300`}
        priority
      />
    </div>
  );
}
