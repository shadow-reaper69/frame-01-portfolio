import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';
import { useMotionPreference } from '@/providers/MotionProvider';
import { ImpactFrame } from '@/components/motion/ImpactFrame';
import type { ProjectCaseStudy } from '@/data/projects';

gsap.registerPlugin(Flip);

interface TransitionPayload {
  id: number;
  project: ProjectCaseStudy;
  sourceRect: DOMRect;
  originKey: string;
  navigated: boolean;
}

interface ProjectTransitionContextValue {
  startTransition: (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectCaseStudy,
    previewEl: HTMLElement | null
  ) => void;
}

const ProjectTransitionContext = createContext<ProjectTransitionContextValue>({
  startTransition: () => {},
});

export const ProjectTransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isReducedMotion } = useMotionPreference();
  const [payload, setPayload] = useState<TransitionPayload | null>(null);
  const [impactActive, setImpactActive] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const activeIdRef = useRef<number>(0);

  const { contextSafe } = useGSAP({ scope: scopeRef });

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const cancelTransition = useCallback(() => {
    activeIdRef.current += 1;
    clearTimers();
    if (overlayRef.current) {
      gsap.killTweensOf(overlayRef.current);
    }
    setImpactActive(false);
    setPayload(null);
  }, [clearTimers]);

  // If reduced motion turns on mid-transition before navigation, preserve navigation!
  useEffect(() => {
    if (isReducedMotion && payload) {
      const targetUrl = !payload.navigated ? `/work/${payload.project.slug}` : null;
      cancelTransition();
      if (targetUrl) {
        navigate(targetUrl);
      }
    }
  }, [isReducedMotion, payload, cancelTransition, navigate]);

  // Cancel pending transition if user navigates via Back/Forward
  useEffect(() => {
    if (
      payload &&
      location.key !== payload.originKey &&
      location.pathname !== `/work/${payload.project.slug}`
    ) {
      cancelTransition();
    }
  }, [location.key, location.pathname, payload, cancelTransition]);

  useEffect(() => {
    return () => {
      clearTimers();
      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
      }
    };
  }, [clearTimers]);

  const runSettleAnimation = contextSafe((id: number, slug: string) => {
    if (activeIdRef.current !== id) return;
    const overlay = overlayRef.current;
    if (!overlay) {
      setImpactActive(false);
      setPayload(null);
      return;
    }

    const destHero = document.querySelector<HTMLElement>(`[data-case-study-hero="${slug}"]`);
    if (destHero) {
      Flip.fit(overlay, destHero, {
        duration: 0.34,
        ease: 'power3.out',
        onComplete: () => {
          if (activeIdRef.current !== id) return;
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
              if (activeIdRef.current !== id) return;
              setImpactActive(false);
              setPayload(null);
            },
          });
        },
      });
    } else {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.32,
        ease: 'power2.out',
        onComplete: () => {
          if (activeIdRef.current !== id) return;
          setImpactActive(false);
          setPayload(null);
        },
      });
    }
  });

  const startTransition = useCallback(
    (
      e: React.MouseEvent<HTMLAnchorElement>,
      project: ProjectCaseStudy,
      previewEl: HTMLElement | null
    ) => {
      if (
        isReducedMotion ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0 ||
        !previewEl
      ) {
        return;
      }

      e.preventDefault();
      clearTimers();
      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
      }

      const id = ++activeIdRef.current;
      const rect = previewEl.getBoundingClientRect();
      setPayload({ id, project, sourceRect: rect, originKey: location.key, navigated: false });
      setImpactActive(true);

      const navTimer = window.setTimeout(() => {
        if (activeIdRef.current !== id) return;
        setPayload((prev) => (prev && prev.id === id ? { ...prev, navigated: true } : prev));
        navigate(`/work/${project.slug}`);
      }, 240);

      const settleTimer = window.setTimeout(() => {
        runSettleAnimation(id, project.slug);
      }, 520);

      timersRef.current.push(navTimer, settleTimer);
    },
    [isReducedMotion, navigate, clearTimers, location.key, runSettleAnimation]
  );

  useGSAP(
    () => {
      if (!payload || !overlayRef.current || isReducedMotion) return;
      const { sourceRect } = payload;

      gsap.fromTo(
        overlayRef.current,
        {
          top: sourceRect.top,
          left: sourceRect.left,
          width: sourceRect.width,
          height: sourceRect.height,
          opacity: 1,
        },
        {
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          duration: 0.38,
          ease: 'expo.inOut',
        }
      );
    },
    { scope: scopeRef, dependencies: [payload?.id, isReducedMotion], revertOnUpdate: true }
  );

  return (
    <ProjectTransitionContext.Provider value={{ startTransition }}>
      <div ref={scopeRef}>
        {children}
        {payload && !isReducedMotion && (
          <>
            <div
              ref={overlayRef}
              aria-hidden="true"
              className="fixed z-[85] pointer-events-none bg-[#101114] border border-[#F9ED69]/40 flex items-center justify-center overflow-hidden"
            >
              <div className="font-mono text-xs tracking-[0.2em] text-[#F9ED69] uppercase">
                {payload.project.number} — {payload.project.title}
              </div>
            </div>
            <ImpactFrame
              active={impactActive}
              label={`${payload.project.number} // ${payload.project.title}`}
            />
          </>
        )}
      </div>
    </ProjectTransitionContext.Provider>
  );
};

export function useProjectTransition() {
  return useContext(ProjectTransitionContext);
}
