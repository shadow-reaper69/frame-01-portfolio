import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionPreference } from '@/providers/MotionProvider';

interface ImpactFrameProps {
  active: boolean;
  onComplete?: () => void;
  label?: string;
  className?: string;
  variant?: 'cut' | 'study';
}

/**
 * Signature anime sakuga-inspired 4-stage impact-frame component:
 * 1. Anticipation (tension line & frame lock)
 * 2. Impact (angular ink silhouette + radial speed lines + #F9ED69/#101114 contrast burst)
 * 3. Release (directional panel cut)
 * 4. Settlement (clean return to editorial surface)
 *
 * Avoids rapid flashing or strobe hazards; skips automatically when reduced motion is active.
 */
export const ImpactFrame: React.FC<ImpactFrameProps> = ({
  active,
  onComplete,
  label = 'FRAME // CUT',
  className = '',
  variant = 'cut',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (active && isReducedMotion) {
      onCompleteRef.current?.();
    }
  }, [active, isReducedMotion]);

  useGSAP(
    () => {
      if (!active || isReducedMotion) return;

      const root = containerRef.current;
      if (!root) return;

      const tl = gsap.timeline({
        onComplete: () => {
          onCompleteRef.current?.();
        },
      });

      // Stage 1: Anticipation
      tl.set(root, { autoAlpha: 1 })
        .fromTo(
          '.impact-anticipation',
          { scaleX: 0.15, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.09, ease: 'power2.in' }
        )
        // Stage 2: Impact — crisp yellow/charcoal graphic frame (single non-strobing hold)
        .fromTo(
          '.impact-burst',
          { clipPath: 'polygon(0 48%, 100% 48%, 100% 52%, 0 52%)', opacity: 1 },
          {
            clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.14,
            ease: 'expo.out',
          }
        )
        .fromTo(
          '.impact-lines',
          { scale: 0.9, opacity: 0 },
          { scale: 1.04, opacity: 1, duration: 0.12, ease: 'power3.out' },
          '<'
        )
        // Stage 3: Release — directional diagonal wipe
        .to(
          '.impact-burst',
          {
            clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
            duration: 0.22,
            ease: 'power3.inOut',
          },
          '+=0.08'
        )
        // Stage 4: Settlement
        .to(root, { autoAlpha: 0, duration: 0.08 });
    },
    { scope: containerRef, dependencies: [active, isReducedMotion], revertOnUpdate: true }
  );

  if (!active || isReducedMotion) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`${
        variant === 'study' ? 'relative w-full h-full' : 'fixed inset-0 z-[90]'
      } pointer-events-none overflow-hidden ${className}`}
    >
      {/* Stage 1: Anticipation tension rule */}
      <div className="impact-anticipation absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#F9ED69]" />

      {/* Stage 2: High-contrast #F9ED69 & #101114 impact graphic */}
      <div className="impact-burst absolute inset-0 bg-[#F9ED69] flex items-center justify-center">
        <svg
          viewBox="0 0 1200 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="impact-lines w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Angular ink silhouette */}
          <polygon points="0,0 420,0 240,700 0,700" fill="#101114" />
          <polygon points="880,0 1200,0 1200,700 1010,700" fill="#252A34" />
          {/* Radial speed lines */}
          <line x1="600" y1="350" x2="80" y2="90" stroke="#101114" strokeWidth="4" />
          <line x1="600" y1="350" x2="1120" y2="120" stroke="#101114" strokeWidth="3" />
          <line x1="600" y1="350" x2="140" y2="610" stroke="#F4F3EE" strokeWidth="2.5" />
          <line x1="600" y1="350" x2="1080" y2="590" stroke="#101114" strokeWidth="4" />
          {/* Central four-point impact star */}
          <path
            d="M600 190L622 328L760 350L622 372L600 510L578 372L440 350L578 328L600 190Z"
            fill="#101114"
          />
          <circle cx="600" cy="350" r="14" fill="#F9ED69" />
          {/* Halftone corner cluster */}
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={920 + c * 22}
                cy={120 + r * 22}
                r={5 - r * 0.8}
                fill="#F9ED69"
              />
            ))
          )}
        </svg>
        <div className="absolute bottom-8 left-8 px-3 py-1 bg-[#101114] text-[#F9ED69] font-mono text-xs tracking-[0.18em] uppercase">
          {label}
        </div>
      </div>
    </div>
  );
};

