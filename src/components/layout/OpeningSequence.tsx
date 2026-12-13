import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionPreference } from '@/providers/MotionProvider';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { SITE_META } from '@/data/site';

/**
 * Short (~1.35s) once-per-session opening sequence using the original FRAME monogram
 * and a localized yellow-and-charcoal impact cut. Immediately skipped in reduced motion.
 */
export const OpeningSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const { isReducedMotion, hasSeenOpening, markOpeningSeen } = useMotionPreference();

  const isVisible = !isReducedMotion && !hasSeenOpening;

  useEffect(() => {
    if (isReducedMotion && !hasSeenOpening) {
      markOpeningSeen();
    }
  }, [isReducedMotion, hasSeenOpening, markOpeningSeen]);

  useEffect(() => {
    if (!isVisible) return;

    const appShell = document.getElementById('app-shell');
    appShell?.setAttribute('inert', '');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        markOpeningSeen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      appShell?.removeAttribute('inert');
    };
  }, [isVisible, markOpeningSeen]);

  useGSAP(
    () => {
      if (!isVisible) return;

      const tl = gsap.timeline({
        onComplete: () => {
          markOpeningSeen();
        },
      });

      tl.fromTo(
        '.opening-monogram',
        { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.42, ease: 'power3.out' }
      )
        .fromTo(
          '.opening-label',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
          '-=0.18'
        )
        .fromTo(
          '.opening-impact',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.22, ease: 'expo.inOut', transformOrigin: 'left center' },
          '+=0.15'
        )
        .to(containerRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.42,
          ease: 'expo.inOut',
        });
    },
    { scope: containerRef, dependencies: [isVisible], revertOnUpdate: true }
  );

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Opening sequence"
      className="fixed inset-0 z-[100] bg-[#101114] flex flex-col items-center justify-center px-6"
    >
      <div className="opening-monogram mb-6" aria-hidden="true">
        <FrameSymbol size={72} variant="monogram" />
      </div>
      <p className="opening-label font-mono text-[11px] tracking-[0.22em] text-[#92969D] uppercase text-center">
        {SITE_META.openingLabel}
      </p>
      <div className="opening-impact w-48 h-[3px] bg-[#F9ED69] mt-6" aria-hidden="true" />
      <button
        ref={skipBtnRef}
        type="button"
        onClick={markOpeningSeen}
        className="mt-10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#92969D] hover:text-[#F9ED69] uppercase transition-colors"
      >
        SKIP INTRO
      </button>
    </div>
  );
};
