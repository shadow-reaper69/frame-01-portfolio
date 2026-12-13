import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';

interface MotionContextValue {
  isReducedMotion: boolean;
  osReducedMotion: boolean;
  userReducedMotion: boolean;
  toggleReducedMotion: () => void;
  hasSeenOpening: boolean;
  markOpeningSeen: () => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

const STORAGE_KEY = 'frame01_reduced_motion';
const OPENING_KEY = 'frame01_opening_seen';

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [osReducedMotion, setOsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [userReducedMotion, setUserReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [hasSeenOpening, setHasSeenOpening] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(OPENING_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const isReducedMotion = osReducedMotion || userReducedMotion;

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(isReducedMotion));
  }, [isReducedMotion]);

  const toggleReducedMotion = useCallback(() => {
    setUserReducedMotion((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const markOpeningSeen = useCallback(() => {
    setHasSeenOpening(true);
    try {
      window.sessionStorage.setItem(OPENING_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <MotionContext.Provider
      value={{
        isReducedMotion,
        osReducedMotion,
        userReducedMotion,
        toggleReducedMotion,
        hasSeenOpening,
        markOpeningSeen,
      }}
    >
      <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
};

export function useMotionPreference(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error('useMotionPreference must be used within MotionProvider');
  }
  return ctx;
}

