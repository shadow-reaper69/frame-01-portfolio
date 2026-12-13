import React from 'react';

interface FrameSymbolProps {
  className?: string;
  size?: number;
  variant?: 'monogram' | 'segmented' | 'deconstructed';
  accentColor?: string;
  strokeColor?: string;
}

/**
 * Original FRAME / 01 brand symbol system.
 * Consistent stroke geometry across monogram, segmented emblem, and deconstructed marks.
 */
export const FrameSymbol: React.FC<FrameSymbolProps> = ({
  className = '',
  size = 48,
  variant = 'monogram',
  accentColor = '#F9ED69',
  strokeColor = '#F4F3EE',
}) => {
  if (variant === 'segmented') {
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
          d="M32 4C47.464 4 60 16.536 60 32"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <path
          d="M60 32C60 47.464 47.464 60 32 60"
          stroke={accentColor}
          strokeWidth="2.5"
        />
        <path
          d="M32 60C16.536 60 4 47.464 4 32"
          stroke={strokeColor}
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M4 32C4 16.536 16.536 4 32 4"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <rect x="24" y="24" width="16" height="16" stroke={strokeColor} strokeWidth="1.5" />
        <path d="M32 14V50M14 32H50" stroke={accentColor} strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'deconstructed') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Outer registration corners */}
        <path d="M8 22V8H22" stroke={strokeColor} strokeWidth="2" />
        <path d="M58 8H72V22" stroke={accentColor} strokeWidth="2" />
        <path d="M72 58V72H58" stroke={strokeColor} strokeWidth="2" />
        <path d="M22 72H8V58" stroke={strokeColor} strokeWidth="2" />
        {/* Deconstructed F / 01 geometry */}
        <path d="M24 24H56V32H32V38H48V46H32V56H24V24Z" fill={strokeColor} />
        <rect x="48" y="48" width="12" height="12" fill={accentColor} />
      </svg>
    );
  }

  // Default: architectural FRAME monogram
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
      <rect x="4" y="4" width="56" height="56" stroke={strokeColor} strokeWidth="1.75" />
      <path d="M18 18H46V25H26V30H40V37H26V48H18V18Z" fill={strokeColor} />
      <path d="M40 40H52V52H40V40Z" fill={accentColor} />
      <line x1="4" y1="12" x2="12" y2="4" stroke={accentColor} strokeWidth="1.75" />
    </svg>
  );
};

