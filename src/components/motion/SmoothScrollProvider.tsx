import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { useMotionPreference } from '@/providers/MotionProvider';

gsap.registerPlugin(ScrollTrigger, Flip);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, options?: { immediate?: boolean }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const { isReducedMotion } = useMotionPreference();
  const isReducedMotionRef = useRef(isReducedMotion);
  isReducedMotionRef.current = isReducedMotion;

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [isReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: { immediate?: boolean }) => {
      const reduced = isReducedMotionRef.current;
      const immediate = options?.immediate || reduced;

      if (!reduced && lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}
