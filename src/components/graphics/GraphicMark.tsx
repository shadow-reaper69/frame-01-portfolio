import React from 'react';

export type GraphicMarkVariant =
  | 'impact-star'
  | 'crosshair'
  | 'registration'
  | 'directional'
  | 'broken-ring'
  | 'brackets'
  | 'speed-lines'
  | 'halftone';

interface GraphicMarkProps {
  variant: GraphicMarkVariant;
  className?: string;
  size?: number;
  color?: string;
  accentColor?: string;
}

/**
 * Reusable symbolic graphics system:
 * Four-point impact star, editorial crosshair, registration marks,
 * angular directional mark, broken geometric rings, typographic brackets,
 * directional speed lines, and asymmetric halftone patterns.
 */
export const GraphicMark: React.FC<GraphicMarkProps> = ({
  variant,
  className = '',
  size = 32,
  color = '#F4F3EE',
  accentColor = '#F9ED69',
}) => {
  switch (variant) {
    case 'impact-star':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M24 2L28.2 19.8L46 24L28.2 28.2L24 46L19.8 28.2L2 24L19.8 19.8L24 2Z"
            fill={accentColor}
          />
          <circle cx="24" cy="24" r="3" fill="#101114" />
        </svg>
      );

    case 'crosshair':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="11" stroke={color} strokeWidth="1.25" />
          <line x1="20" y1="2" x2="20" y2="14" stroke={color} strokeWidth="1.25" />
          <line x1="20" y1="26" x2="20" y2="38" stroke={color} strokeWidth="1.25" />
          <line x1="2" y1="20" x2="14" y2="20" stroke={color} strokeWidth="1.25" />
          <line x1="26" y1="20" x2="38" y2="20" stroke={color} strokeWidth="1.25" />
          <circle cx="20" cy="20" r="2" fill={accentColor} />
        </svg>
      );

    case 'registration':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 14V4H14" stroke={color} strokeWidth="1.5" />
          <path d="M22 4H32V14" stroke={accentColor} strokeWidth="1.5" />
          <path d="M32 22V32H22" stroke={color} strokeWidth="1.5" />
          <path d="M14 32H4V22" stroke={color} strokeWidth="1.5" />
          <rect x="16" y="16" width="4" height="4" fill={accentColor} />
        </svg>
      );

    case 'directional':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path d="M6 30L28 8M28 8H12M28 8V24" stroke={accentColor} strokeWidth="2" />
          <path d="M6 18L18 6" stroke={color} strokeWidth="1.25" />
        </svg>
      );

    case 'broken-ring':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M32 6C46.3594 6 58 17.6406 58 32C58 37.8 56.1 43.1 52.9 47.4"
            stroke={color}
            strokeWidth="1.75"
          />
          <path
            d="M44 55.1C40.4 57 36.3 58 32 58C17.6406 58 6 46.3594 6 32C6 25.7 8.2 20 11.9 15.5"
            stroke={accentColor}
            strokeWidth="2"
          />
          <circle cx="32" cy="32" r="14" stroke={color} strokeWidth="1" strokeDasharray="3 5" />
        </svg>
      );

    case 'brackets':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 2H4V22H12" stroke={accentColor} strokeWidth="1.75" />
          <path d="M36 2H44V22H36" stroke={color} strokeWidth="1.75" />
          <line x1="18" y1="12" x2="30" y2="12" stroke={color} strokeWidth="1.25" />
        </svg>
      );

    case 'speed-lines':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <line x1="2" y1="8" x2="78" y2="8" stroke={accentColor} strokeWidth="2" />
          <line x1="18" y1="16" x2="78" y2="16" stroke={color} strokeWidth="1.5" />
          <line x1="8" y1="24" x2="64" y2="24" stroke={color} strokeWidth="1" />
          <line x1="30" y1="32" x2="78" y2="32" stroke={accentColor} strokeWidth="1.5" />
        </svg>
      );

    case 'halftone':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const r = Math.max(1, 3.8 - (row + col) * 0.45);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={8 + col * 12}
                  cy={8 + row * 12}
                  r={r}
                  fill={row + col < 3 ? accentColor : color}
                  opacity={0.85}
                />
              );
            })
          )}
        </svg>
      );
  }
};

