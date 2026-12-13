import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionPreference } from '@/providers/MotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface RevealImageProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}

/**
 * Directional clip-path reveal for visual plates and project previews.
 */
export const RevealImage: React.FC<RevealImageProps> = ({
  children,
  direction = 'up',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (isReducedMotion) return;
      const el = containerRef.current;
      if (!el) return;

      const fromClip =
        direction === 'left'
          ? 'inset(0% 100% 0% 0%)'
          : direction === 'right'
          ? 'inset(0% 0% 0% 100%)'
          : 'inset(100% 0% 0% 0%)';

      gsap.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.6 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [isReducedMotion, direction], revertOnUpdate: true }
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

