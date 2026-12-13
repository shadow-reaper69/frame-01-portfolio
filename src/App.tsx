import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionProvider } from '@/providers/MotionProvider';
import { SmoothScrollProvider, useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { ProjectTransitionProvider } from '@/components/motion/ProjectTransition';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { OpeningSequence } from '@/components/layout/OpeningSequence';
import { GlitchCursor } from '@/components/motion/GlitchCursor';

const HomePage = lazy(() => import('@/pages/HomePage'));
const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage'));

function resolveHashElement(hash: string): HTMLElement | null {
  if (!hash || hash === '#') return null;
  try {
    const id = decodeURIComponent(hash.slice(1));
    return id ? document.getElementById(id) : null;
  } catch {
    return null;
  }
}

/**
 * Single scroll restoration owner across routes and hash targets.
 * Retries hash target lookup across lazy-loaded Suspense commits.
 */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let rafId = 0;
    let attempts = 0;
    let cancelled = false;

    const tryScroll = () => {
      if (cancelled) return;
      if (hash) {
        const target = resolveHashElement(hash);
        if (target) {
          scrollTo(target, { immediate: true });
          ScrollTrigger.refresh();
          return;
        }
        if (attempts < 60) {
          attempts += 1;
          rafId = window.requestAnimationFrame(tryScroll);
        }
      } else {
        scrollTo(0, { immediate: true });
        ScrollTrigger.refresh();
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, hash, scrollTo]);

  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#101114] font-mono text-xs tracking-[0.18em] text-[#92969D] uppercase">
    LOADING FRAME // 01
  </div>
);

export const App: React.FC = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  return (
    <MotionProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SmoothScrollProvider>
          <ProjectTransitionProvider>
            <GlitchCursor />
            <OpeningSequence />
            <ScrollManager />
            <div id="app-shell" className="min-h-screen flex flex-col bg-[#101114] text-[#F4F3EE]">
              <a href="#main-content" className="skip-link">
                SKIP TO CONTENT
              </a>
              <Navbar />
              <div className="flex-1">
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/work/:slug" element={<CaseStudyPage />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </Suspense>
              </div>
              <Footer />
            </div>
          </ProjectTransitionProvider>
        </SmoothScrollProvider>
      </BrowserRouter>
    </MotionProvider>
  );
};

export default App;
