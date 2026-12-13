import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionPreference } from '@/providers/MotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface MaskedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  splitBy?: 'words' | 'lines';
  delay?: number;
  scrollTrigger?: boolean;
}

/**
 * Editorial masked text reveal (inspired by React Bits SplitText, adapted to FRAME / 01).
 * Preserves full phrase accessibility via aria-label on the host element.
 */
export const MaskedText: React.FC<MaskedTextProps> = ({
  text,
  as: Tag = 'div',
  className = '',
  splitBy = 'words',
  delay = 0,
  scrollTrigger = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();

  const tokens = splitBy === 'lines' ? text.split('\n') : text.split(' ');

  useGSAP(
    () => {
      if (isReducedMotion) return;
      const items = containerRef.current?.querySelectorAll('.masked-token');
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.045,
          delay,
          ease: 'power3.out',
          scrollTrigger: scrollTrigger
            ? {
                trigger: containerRef.current,
                start: 'top 88%',
                once: true,
              }
            : undefined,
        }
      );
    },
    { scope: containerRef, dependencies: [isReducedMotion, text], revertOnUpdate: true }
  );

  return (
    <Tag ref={containerRef as never} className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          aria-hidden="true"
          className={`inline-block overflow-hidden align-top ${
            splitBy === 'lines' ? 'block' : 'mr-[0.26em] last:mr-0'
          }`}
        >
          <span className="masked-token inline-block will-change-transform">{token}</span>
        </span>
      ))}
    </Tag>
  );
};

