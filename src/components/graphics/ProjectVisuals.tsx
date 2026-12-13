import React from 'react';

interface ProjectVisualProps {
  slug: string;
  className?: string;
}

/**
 * Bespoke SVG editorial artwork for each of the 4 concept projects.
 * Designed as high-craft vector plates rather than stock placeholders.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ slug, className = '' }) => {
  switch (slug) {
    case 'forme':
      return (
        <svg
          viewBox="0 0 800 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="FORME architectural elevation vector plate"
        >
          <rect width="800" height="520" fill="#17191E" />
          {/* Architectural elevation grid */}
          <line x1="80" y1="0" x2="80" y2="520" stroke="#3C414B" strokeWidth="1" />
          <line x1="280" y1="0" x2="280" y2="520" stroke="#3C414B" strokeWidth="1" />
          <line x1="560" y1="0" x2="560" y2="520" stroke="#3C414B" strokeWidth="1" />
          <line x1="0" y1="140" x2="800" y2="140" stroke="#3C414B" strokeWidth="1" />
          <line x1="0" y1="380" x2="800" y2="380" stroke="#3C414B" strokeWidth="1" />
          {/* Brutalist concrete cantilever volume */}
          <rect x="80" y="140" width="480" height="240" fill="#252A34" />
          <rect x="160" y="80" width="320" height="140" fill="#F4F3EE" />
          <rect x="280" y="220" width="280" height="160" fill="#101114" />
          {/* Sun aperture */}
          <circle cx="560" cy="140" r="56" fill="#F9ED69" />
          <line x1="560" y1="40" x2="560" y2="240" stroke="#101114" strokeWidth="2" />
          <line x1="460" y1="140" x2="660" y2="140" stroke="#101114" strokeWidth="2" />
          {/* Elevation dimension ticks */}
          <path d="M80 420H560" stroke="#92969D" strokeWidth="1" />
          <path d="M80 412V428M280 412V428M560 412V428" stroke="#F9ED69" strokeWidth="1.5" />
          <text x="88" y="446" fill="#92969D" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            ELEV. +12.40M / SECTION A-A
          </text>
        </svg>
      );

    case 'afterimage':
      return (
        <svg
          viewBox="0 0 800 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="AFTERIMAGE kinetic streetwear graphic plate"
        >
          <rect width="800" height="520" fill="#F9ED69" />
          {/* Diagonal sakuga cut */}
          <polygon points="0,340 800,110 800,520 0,520" fill="#101114" />
          <polygon points="120,0 440,0 260,520 40,520" fill="#252A34" opacity="0.92" />
          {/* Speed lines */}
          <line x1="0" y1="90" x2="720" y2="90" stroke="#101114" strokeWidth="4" />
          <line x1="180" y1="115" x2="800" y2="115" stroke="#101114" strokeWidth="2" />
          <line x1="60" y1="410" x2="760" y2="410" stroke="#F9ED69" strokeWidth="3" />
          {/* Impact star */}
          <path
            d="M580 130L594 196L660 210L594 224L580 290L566 224L500 210L566 196L580 130Z"
            fill="#F4F3EE"
          />
          <rect x="70" y="54" width="164" height="32" fill="#101114" />
          <text x="84" y="75" fill="#F9ED69" fontFamily="IBM Plex Mono, monospace" fontSize="13" fontWeight="600">
            DROP 02 // ARCHIVE
          </text>
        </svg>
      );

    case 'mono':
      return (
        <svg
          viewBox="0 0 800 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="MONO hardware synthesizer schematic vector plate"
        >
          <rect width="800" height="520" fill="#252A34" />
          {/* Hardware chassis */}
          <rect x="90" y="90" width="620" height="340" fill="#101114" stroke="#3C414B" strokeWidth="2" />
          <line x1="90" y1="160" x2="710" y2="160" stroke="#3C414B" strokeWidth="1.5" />
          {/* Signal modules */}
          <rect x="130" y="196" width="140" height="190" stroke="#92969D" strokeWidth="1.25" />
          <rect x="310" y="196" width="180" height="190" stroke="#F4F3EE" strokeWidth="1.5" />
          <rect x="530" y="196" width="140" height="190" stroke="#92969D" strokeWidth="1.25" />
          {/* Rotary encoders */}
          <circle cx="200" cy="260" r="32" stroke="#F4F3EE" strokeWidth="2" />
          <line x1="200" y1="260" x2="220" y2="236" stroke="#F9ED69" strokeWidth="2.5" />
          <circle cx="600" cy="260" r="32" stroke="#F4F3EE" strokeWidth="2" />
          <line x1="600" y1="260" x2="600" y2="228" stroke="#F9ED69" strokeWidth="2.5" />
          {/* Waveform matrix */}
          <polyline
            points="334,290 360,240 388,330 416,250 444,310 468,290"
            stroke="#F9ED69"
            strokeWidth="2.5"
            fill="none"
          />
          <text x="130" y="132" fill="#F4F3EE" fontFamily="IBM Plex Mono, monospace" fontSize="14">
            MONO // SYNTH-01 SIGNAL MATRIX
          </text>
          <circle cx="668" cy="126" r="6" fill="#F9ED69" />
        </svg>
      );

    case 'nocturne':
    default:
      return (
        <svg
          viewBox="0 0 800 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full object-cover ${className}`}
          role="img"
          aria-label="NOCTURNE cultural archive acoustic ring composition"
        >
          <rect width="800" height="520" fill="#101114" />
          {/* Broken concentric acoustic rings */}
          <circle cx="420" cy="260" r="200" stroke="#3C414B" strokeWidth="1.25" />
          <path
            d="M420 100C508.366 100 580 171.634 580 260C580 315 552 363 510 392"
            stroke="#F4F3EE"
            strokeWidth="2.5"
          />
          <path
            d="M340 398C292 370 260 319 260 260C260 188 308 128 374 107"
            stroke="#F9ED69"
            strokeWidth="3"
          />
          <circle cx="420" cy="260" r="88" stroke="#92969D" strokeWidth="1.25" strokeDasharray="6 8" />
          <circle cx="420" cy="260" r="26" fill="#F9ED69" />
          {/* Ink silhouette pillars */}
          <rect x="96" y="72" width="44" height="376" fill="#252A34" />
          <rect x="660" y="72" width="12" height="376" fill="#F4F3EE" />
          <text x="96" y="476" fill="#92969D" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            NOCTURNE // PROGRAMME 04 — 23:00–05:00
          </text>
        </svg>
      );
  }
};

