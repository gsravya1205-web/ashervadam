import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 26,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface CurveProps {
  className?: string;
}

/**
 * Signature flowing warm-taupe Bezier ribbon inspired directly by the reference video's
 * sweeping curved line-art overlays across light ivory & stone sections.
 */
export const FlowingRibbonSvg: React.FC<CurveProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1440 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <motion.path
      d="M-60 220 C 210 380, 480 40, 820 190 C 1090 310, 1290 120, 1500 210"
      stroke="#B59E82"
      strokeOpacity="0.48"
      strokeWidth="1.5"
      pathLength={1}
      strokeDasharray="1"
      initial={{ strokeDashoffset: 1, opacity: 0 }}
      whileInView={{ strokeDashoffset: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      d="M-40 270 C 260 420, 520 95, 860 235 C 1140 350, 1320 175, 1510 250"
      stroke="#C9BCA9"
      strokeOpacity="0.42"
      strokeWidth="1.15"
      pathLength={1}
      strokeDasharray="1"
      initial={{ strokeDashoffset: 1, opacity: 0 }}
      whileInView={{ strokeDashoffset: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 2.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

/**
 * Left-side organic taupe curve + crisp white contour line-art motif
 * directly adapting the reference video's Featured Services visual framing.
 */
export const OrganicLeftArchSvg: React.FC<CurveProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 560 580"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M-80 90 C 90 10, 290 45, 385 180 C 480 315, 445 505, 290 565 C 150 615, -20 530, -80 430 Z"
      fill="#B59E82"
      fillOpacity="0.88"
    />
    <motion.path
      d="M-65 180 C 80 125, 255 155, 355 280 C 445 390, 420 510, 315 565"
      stroke="#FAF8F5"
      strokeOpacity="0.82"
      strokeWidth="1.5"
      pathLength={1}
      strokeDasharray="1"
      initial={{ strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      d="M-40 255 C 120 205, 265 255, 345 395"
      stroke="#FAF8F5"
      strokeOpacity="0.55"
      strokeWidth="1.2"
      pathLength={1}
      strokeDasharray="1"
      initial={{ strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

/**
 * Right-side soft warm stone organic backdrop curve seen behind editorial content blocks.
 */
export const OrganicStoneBackdropSvg: React.FC<CurveProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 920 620"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M120 80 C 300 -30, 620 -10, 810 110 C 990 225, 960 475, 760 560 C 560 645, 220 590, 95 455 C -15 335, -35 175, 120 80 Z"
      fill="#EAE5DC"
      fillOpacity="0.72"
    />
  </svg>
);
