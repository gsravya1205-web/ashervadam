import React from 'react';

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Authentic Aseervadam's Multi Speciality Dental Care & Implant Center logo
 * directly extracted and refined from the clinic's official card.
 * Features the signature blue tooth with intertwined calligraphic 'A',
 * terracotta cursive 'seervadam's', and the bold Multi Speciality Dental Care & Implant Center brandmark.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  inverted = false,
  size = 'md',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
      ? 'h-14 sm:h-16'
      : 'h-10 sm:h-12';

  const logoSrc = inverted
    ? '/images/clinic-logo-white.png'
    : '/images/clinic-logo.png';

  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src={logoSrc}
        alt="Aseervadam's Multi Speciality Dental Care & Implant Center"
        className={`${heightClass} w-auto object-contain transition-transform duration-300 hover:scale-[1.02]`}
        loading="eager"
      />
    </div>
  );
};
