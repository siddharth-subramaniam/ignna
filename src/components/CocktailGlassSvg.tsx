import React from 'react';

interface CocktailGlassSvgProps {
  type?: string;
  className?: string;
  color?: string;
}

export default function CocktailGlassSvg({
  type = 'coupe',
  className = 'w-24 h-28',
  color = '#C96D4B',
}: CocktailGlassSvgProps) {
  const normalized = type.toLowerCase();

  if (normalized.includes('rocks') || normalized.includes('tumbler')) {
    return (
      <svg
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M20 25 L30 105 L70 105 L80 25 Z"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="opacity-80"
        />
        <path
          d="M25 45 L75 45 L68 100 L32 100 Z"
          fill={color}
          fillOpacity="0.15"
        />
        <rect
          x="40"
          y="55"
          width="20"
          height="20"
          rx="3"
          stroke={color}
          strokeWidth="1.5"
          strokeOpacity="0.5"
          fill={color}
          fillOpacity="0.08"
        />
        <ellipse cx="50" cy="25" rx="30" ry="4" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
        <line x1="28" y1="35" x2="34" y2="95" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes('collins') || normalized.includes('highball') || normalized.includes('fizz')) {
    return (
      <svg
        viewBox="0 0 100 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M32 15 L36 125 L64 125 L68 15 Z"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="opacity-80"
        />
        <path
          d="M34 40 L66 40 L63 120 L37 120 Z"
          fill={color}
          fillOpacity="0.15"
        />
        <ellipse cx="50" cy="15" rx="18" ry="3" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
        <line x1="38" y1="25" x2="40" y2="115" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round" />
        <circle cx="50" cy="60" r="2" fill={color} fillOpacity="0.6" />
        <circle cx="46" cy="85" r="2.5" fill={color} fillOpacity="0.6" />
        <circle cx="54" cy="105" r="1.5" fill={color} fillOpacity="0.6" />
      </svg>
    );
  }

  if (normalized.includes('spritz') || normalized.includes('balloon')) {
    return (
      <svg
        viewBox="0 0 100 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M26 30 C26 65 38 75 50 78 C62 75 74 65 74 30 Z"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="opacity-80"
        />
        <path
          d="M30 42 C30 63 40 70 50 72 C60 70 70 63 70 42 Z"
          fill={color}
          fillOpacity="0.18"
        />
        <ellipse cx="50" cy="30" rx="24" ry="4" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
        <line x1="50" y1="78" x2="50" y2="120" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="50" cy="122" rx="20" ry="3" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
      </svg>
    );
  }

  // Default: Coupe / Nick & Nora
  return (
    <svg
      viewBox="0 0 100 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M20 30 C20 62 38 70 50 72 C62 70 80 62 80 30 Z"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        className="opacity-80"
      />
      <path
        d="M24 40 C24 58 38 65 50 66 C62 65 76 58 76 40 Z"
        fill={color}
        fillOpacity="0.18"
      />
      <ellipse cx="50" cy="30" rx="30" ry="5" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
      <line x1="50" y1="72" x2="50" y2="120" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="50" cy="122" rx="22" ry="3.5" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
    </svg>
  );
}
