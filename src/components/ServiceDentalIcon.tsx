import React from 'react';

interface ServiceDentalIconProps {
  name: string;
}

/**
 * Minimal architectural line-art dental illustrations inspired by clean clinical icon grids,
 * rendered in warm dark espresso/navy strokes with subtle champagne-taupe and sky accents.
 */
export const ServiceDentalIcon: React.FC<ServiceDentalIconProps> = ({ name }) => {
  const stroke = '#2D241E';
  const fillSoft = '#EAE2D6';
  const fillBlue = '#DFECF5';

  switch (name) {
    case 'Root canals':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M21 18c-5 0-9 4.2-9 10.5 0 5.5 2.5 11.2 4.3 18.8.8 3.2 2.4 5.7 4.4 5.7 1.9 0 2.9-2.8 4.1-7.4.9-3.2 2.2-5 3.6-5h7.2c1.4 0 2.7 1.8 3.6 5 1.2 4.6 2.2 7.4 4.1 7.4 2 0 3.6-2.5 4.4-5.7 1.8-7.6 4.3-13.3 4.3-18.8 0-6.3-4-10.5-9-10.5-3.2 0-5.4 1.4-7 2.4-1.6-1-3.8-2.4-7-2.4Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M32 6v26" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
          <rect x="29.5" y="5" width="5" height="6" rx="1.2" fill={fillSoft} stroke={stroke} strokeWidth="1.8" />
          <path d="M23.5 34c.8 4.8 1.5 9.2 1.8 12.2M40.5 34c-.8 4.8-1.5 9.2-1.8 12.2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 2.5" />
        </svg>
      );

    case 'Dental implants':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M20 14c-3.5 0-6 2.9-6 7.2 0 4.8 3 9.2 6.5 9.8h23c3.5-.6 6.5-5 6.5-9.8 0-4.3-2.5-7.2-6-7.2-3 0-5.2 1.6-6.5 2.4-1.4-.8-3.2-1.4-5.5-1.4s-4.1.6-5.5 1.4C25.2 15.6 23 14 20 14Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <rect x="27" y="31" width="10" height="4.5" rx="1" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
          <path
            d="M26.5 35.5h11l-1.8 18c-.3 2.3-1.8 3.5-3.7 3.5s-3.4-1.2-3.7-3.5l-1.8-18Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M26 40.5l12-2M26.5 45.5l11-2M27.3 50.5l9.4-1.8" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'Teeth whitening':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M22 17c-4.8 0-8.5 4-8.5 9.8 0 5.4 2.4 11 4.2 18.2.8 3 2.3 5.2 4.1 5.2 1.8 0 2.8-2.6 3.9-6.9.8-2.9 2-4.6 3.3-4.6h6c1.3 0 2.5 1.7 3.3 4.6 1.1 4.3 2.1 6.9 3.9 6.9 1.8 0 3.3-2.2 4.1-5.2 1.8-7.2 4.2-12.8 4.2-18.2 0-5.8-3.7-9.8-8.5-9.8-3 0-5 1.3-6.5 2.2-1.5-.9-3.5-2.2-6.5-2.2Z"
            fill={fillBlue}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <g className="origin-center animate-pulse">
            <path d="M49 10v8M45 14h8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <path d="M14 11v6M11 14h6" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          </g>
          <path d="M25 25c2.2-1.4 4.8-1.4 7 0" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Veneers & crowns':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M20 29c0 6 2.5 11.4 4.2 17.6.7 2.8 2 4.9 3.6 4.9 1.6 0 2.4-2.3 3.4-6.1.6-2.4 1.6-3.9 2.8-3.9s2.2 1.5 2.8 3.9c1 3.8 1.8 6.1 3.4 6.1 1.6 0 2.9-2.1 3.6-4.9C45.5 40.4 48 35 48 29"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 14c-4 0-7 3.2-7 8 0 2.8.8 5.2 1.8 7.2 4.2 1.8 10 2.4 15.7 2.4s11.5-.6 15.7-2.4c1-2 1.8-4.4 1.8-7.2 0-4.8-3-8-7-8-3 0-5 1.4-6.5 2.3-1.4-.9-3.2-1.5-4-1.5s-2.6.6-4 1.5C26.5 15.4 24.5 14 21.5 14Z"
            fill={fillBlue}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Fillings and sealants':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M22 20c-4.8 0-8.5 4-8.5 9.8 0 5.4 2.4 11 4.2 18.2.8 3 2.3 5.2 4.1 5.2 1.8 0 2.8-2.6 3.9-6.9.8-2.9 2-4.6 3.3-4.6h6c1.3 0 2.5 1.7 3.3 4.6 1.1 4.3 2.1 6.9 3.9 6.9 1.8 0 3.3-2.2 4.1-5.2 1.8-7.2 4.2-12.8 4.2-18.2 0-5.8-3.7-9.8-8.5-9.8-3 0-5 1.3-6.5 2.2-1.5-.9-3.5-2.2-6.5-2.2Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M24 14.5c2.2-1.6 5.2-2.2 8-2.2s5.8.6 8 2.2c2.2 1.6 3.2 4.1 2.2 6-1.2 2.2-5.4 3.5-10.2 3.5s-9-1.3-10.2-3.5c-1-1.9 0-4.4 2.2-6Z"
            fill={fillBlue}
            stroke={stroke}
            strokeWidth="2"
          />
        </svg>
      );

    case 'Laser dentistry':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="13" y="34" width="32" height="16" rx="8" fill={fillSoft} stroke={stroke} strokeWidth="2.1" />
          <path
            d="M20 34v-4.5c0-3.2 2.5-5.5 5.5-5.5 2 0 3.2.8 4.5 1.5 1.3-.7 2.5-1.5 4.5-1.5 3 0 5.5 2.3 5.5 5.5V34"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
          />
          <path d="M44 13l7 6-5 5-7-6 5-5Z" fill={fillBlue} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <path d="M39 22l-5 4" stroke="#B59E82" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2.5 2.5" className="animate-pulse" />
        </svg>
      );

    case 'Paediatrics':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="32" r="19" fill="#FFFFFF" stroke={stroke} strokeWidth="2.1" />
          <path d="M14.5 25c4.5 3.5 11.5 3.5 17-1 5.5-4.5 13-3.5 18 1.5" fill={fillSoft} stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="25" cy="31" r="1.6" fill={stroke} />
          <circle cx="39" cy="31" r="1.6" fill={stroke} />
          <path d="M23.5 38.5c2.2 4 5.2 5.8 8.5 5.8s6.3-1.8 8.5-5.8h-17Z" fill={fillBlue} stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );

    case 'Dentures & bridges':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M12 40c0-5 4-8 10-8h20c6 0 10 3 10 8v4c0 3.2-2.6 5.5-6 5.5H18c-3.4 0-6-2.3-6-5.5v-4Z" fill={fillSoft} stroke={stroke} strokeWidth="2.1" />
          <path d="M17 32v-6.5c0-2.5 2-4.5 4.5-4.5h3c2.5 0 4.5 2 4.5 4.5V32M29 32v-7c0-2.5 2-4.5 4.5-4.5h1c2.5 0 4.5 2 4.5 4.5V32M39 32v-6.5c0-2.5 2-4.5 4.5-4.5h2c2.5 0 4.5 2 4.5 4.5V32" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
          <path d="M26 14l1 3M32 12v3.5M38 14l-1 3" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Extractions':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M17 22c-3 0-5.5 2.5-5.5 6.2 0 4 1.6 7.8 2.8 12.6.5 2 1.5 3.5 2.7 3.5 1.1 0 1.8-1.7 2.5-4.5.5-1.9 1.3-3 2.2-3h3.6c.9 0 1.7 1.1 2.2 3 .7 2.8 1.4 4.5 2.5 4.5 1.2 0 2.2-1.5 2.7-3.5 1.2-4.8 2.8-8.6 2.8-12.6 0-3.7-2.5-6.2-5.5-6.2-2 0-3.3.9-4.3 1.5-1-.6-2.3-1.5-4.3-1.5Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M41 22c-3 0-5.5 2.5-5.5 6.2 0 4 1.6 7.8 2.8 12.6.5 2 1.5 3.5 2.7 3.5 1.1 0 1.8-1.7 2.5-4.5.5-1.9 1.3-3 2.2-3h3.6c.9 0 1.7 1.1 2.2 3 .7 2.8 1.4 4.5 2.5 4.5 1.2 0 2.2-1.5 2.7-3.5 1.2-4.8 2.8-8.6 2.8-12.6 0-3.7-2.5-6.2-5.5-6.2-2 0-3.3.9-4.3 1.5-1-.6-2.3-1.5-4.3-1.5Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M47 10v7M44 13l3-3 3 3" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Cosmetic procedures':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="11" y="22" width="13" height="20" rx="4.5" fill="#FFFFFF" stroke={stroke} strokeWidth="2.1" />
          <rect x="25.5" y="20" width="13" height="23" rx="4.5" fill={fillSoft} stroke={stroke} strokeWidth="2.1" />
          <rect x="40" y="22" width="13" height="20" rx="4.5" fill="#FFFFFF" stroke={stroke} strokeWidth="2.1" />
          <path d="M51 11v6M48 14h6" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" className="animate-pulse" />
        </svg>
      );

    case 'Bonding':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M22 18c-5 0-9 4-9 10 0 5.5 2.5 11.2 4.3 18.6.8 3.1 2.3 5.4 4.2 5.4 1.9 0 2.9-2.7 4-7.1.9-3.1 2.1-4.9 3.5-4.9h6c1.4 0 2.6 1.8 3.5 4.9 1.1 4.4 2.1 7.1 4 7.1 1.9 0 3.4-2.3 4.2-5.4C48.5 39.2 51 33.5 51 28c0-6-4-10-9-10-3.1 0-5.2 1.4-6.8 2.3-1.6-.9-3.7-2.3-6.8-2.3Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M36 18.5c5.8 0 11 3.5 11 9.5 0 2.6-.7 5.2-1.5 7.5-4.5-.8-8.2-3.7-9.5-8.5-.6-2.4-.5-5.7 0-8.5Z"
            fill={fillBlue}
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Teeth reshaping':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="14" y="25" width="16" height="17" rx="4" fill="#FFFFFF" stroke={stroke} strokeWidth="2.1" />
          <rect x="34" y="25" width="16" height="17" rx="4" fill={fillSoft} stroke={stroke} strokeWidth="2.1" />
          <path d="M16 17h32" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M16 14v6M48 14v6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'Check-ups':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M20 20c-4.5 0-8 3.8-8 9.2 0 5 2.2 10.2 3.8 17 .7 2.8 2.1 4.8 3.8 4.8 1.6 0 2.5-2.4 3.5-6.4.8-2.7 1.8-4.3 3.1-4.3h5.6c1.3 0 2.3 1.6 3.1 4.3 1 4 1.9 6.4 3.5 6.4 1.7 0 3.1-2 3.8-4.8 1.6-6.8 3.8-12 3.8-17 0-5.4-3.5-9.2-8-9.2-2.8 0-4.7 1.2-6.1 2-1.4-.8-3.3-2-6.1-2Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="20" r="7.5" fill={fillBlue} stroke={stroke} strokeWidth="2" />
          <path d="M46 27.5v22" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'Teeth cleaning':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M21 20c-4.6 0-8.2 3.8-8.2 9.4 0 5.1 2.3 10.4 4 17.3.7 2.9 2.2 5 3.9 5 1.7 0 2.7-2.5 3.7-6.6.8-2.8 1.9-4.4 3.2-4.4h5.8c1.3 0 2.4 1.6 3.2 4.4 1 4.1 2 6.6 3.7 6.6 1.7 0 3.2-2.1 3.9-5 1.7-6.9 4-12.2 4-17.3 0-5.6-3.6-9.4-8.2-9.4-2.9 0-4.8 1.2-6.2 2.1-1.4-.9-3.3-2.1-6.2-2.1Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M46 11l-7 10" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="17" cy="14" r="1.8" fill={stroke} />
          <circle cx="24" cy="12" r="1.4" fill={stroke} />
          <circle cx="49" cy="24" r="1.6" fill={stroke} />
        </svg>
      );

    case 'Emergency care':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M21 20c-4.6 0-8.2 3.8-8.2 9.4 0 5.1 2.3 10.4 4 17.3.7 2.9 2.2 5 3.9 5 1.7 0 2.7-2.5 3.7-6.6.8-2.8 1.9-4.4 3.2-4.4h5.8c1.3 0 2.4 1.6 3.2 4.4 1 4.1 2 6.6 3.7 6.6 1.7 0 3.2-2.1 3.9-5 1.7-6.9 4-12.2 4-17.3 0-5.6-3.6-9.4-8.2-9.4-2.9 0-4.8 1.2-6.2 2.1-1.4-.9-3.3-2.1-6.2-2.1Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <g className="animate-pulse">
            <circle cx="46" cy="18" r="8.5" fill={fillSoft} stroke={stroke} strokeWidth="2" />
            <path d="M46 14v8M42 18h8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'Oral surgery':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="13" y="34" width="38" height="15" rx="7.5" fill={fillSoft} stroke={stroke} strokeWidth="2.1" />
          <path
            d="M22 34v-6.5c0-3.5 2.5-6 5.8-6 2 0 3.2.8 4.2 1.4 1-.6 2.2-1.4 4.2-1.4 3.3 0 5.8 2.5 5.8 6V34"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="2.1"
          />
          <path d="M49 12l-9 9M45 12h4v4" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Mouth guards':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M12 34c0-9.5 8.8-16 20-16s20 6.5 20 16c0 5-3.4 9-8.5 9-3.5 0-6-2.2-11.5-2.2S24 43 20.5 43C15.4 43 12 39 12 34Z"
            fill={fillBlue}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M21 30.5c3-2.5 6.8-3.8 11-3.8s8 1.3 11 3.8" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'X-ray':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="14" y="12" width="36" height="40" rx="5" fill={fillBlue} stroke={stroke} strokeWidth="2.1" />
          <path
            d="M25.5 23c-3 0-5.2 2.5-5.2 6.2 0 3.3 1.4 6.6 2.5 11.1.5 1.9 1.4 3.2 2.5 3.2 1.1 0 1.8-1.6 2.4-4.2.5-1.8 1.2-2.8 2-2.8h4.6c.8 0 1.5 1 2 2.8.6 2.6 1.3 4.2 2.4 4.2 1.1 0 2-1.3 2.5-3.2 1.1-4.5 2.5-7.8 2.5-11.1 0-3.7-2.2-6.2-5.2-6.2-1.9 0-3.1.8-4 1.4-.9-.6-2.1-1.4-4-1.4Z"
            fill="#FFFFFF"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Online dentist booking':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <rect x="13" y="16" width="38" height="34" rx="5" fill="#FFFFFF" stroke={stroke} strokeWidth="2.1" />
          <path d="M13 26h38" stroke={stroke} strokeWidth="2" />
          <path d="M23 11v8M41 11v8" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
          <rect x="15" y="18" width="34" height="6" rx="2" fill={fillSoft} />
          <path d="M25 37l4.5 4.5L39 32" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path
            d="M22 18c-4.8 0-8.5 4-8.5 9.8 0 5.4 2.4 11 4.2 18.2.8 3 2.3 5.2 4.1 5.2 1.8 0 2.8-2.6 3.9-6.9.8-2.9 2-4.6 3.3-4.6h6c1.3 0 2.5 1.7 3.3 4.6 1.1 4.3 2.1 6.9 3.9 6.9 1.8 0 3.3-2.2 4.1-5.2 1.8-7.2 4.2-12.8 4.2-18.2 0-5.8-3.7-9.8-8.5-9.8-3 0-5 1.3-6.5 2.2-1.5-.9-3.5-2.2-6.5-2.2Z"
            fill={fillSoft}
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
