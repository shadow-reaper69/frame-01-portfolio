import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES, type ServiceItem } from '@/data/services';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { useMotionPreference } from '@/providers/MotionProvider';
import { MOTION_EASE } from '@/lib/motion';

const ServiceVisualComposition: React.FC<{ variant: ServiceItem['graphicVariant'] }> = ({
  variant,
}) => {
  switch (variant) {
    case 'architecture':
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
          <FrameSymbol size={96} variant="deconstructed" />
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase text-center">
            SEMANTIC STRUCTURE // CLEAN LIFECYCLE
          </p>
        </div>
      );
    case 'identity':
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
          <FrameSymbol size={96} variant="segmented" />
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase text-center">
            SYMBOLIC SYSTEM // EDITORIAL VOICE
          </p>
        </div>
      );
    case 'landing':
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
          <GraphicMark variant="directional" size={88} />
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase text-center">
            DECISIVE HIERARCHY // HIGH CONTRAST
          </p>
        </div>
      );
    case 'motion':
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
          <GraphicMark variant="impact-star" size={96} />
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase text-center">
            SAKUGA TIMING // ACCESSIBLE FALLBACK
          </p>
        </div>
      );
    case 'interface':
      return (
        <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
          <GraphicMark variant="crosshair" size={96} />
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase text-center">
            TOKENIZED SYSTEMS // STRICT TYPES
          </p>
        </div>
      );
  }
};

export const ServiceIndex: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const refreshTimerRef = useRef<number | null>(null);
  const { isReducedMotion } = useMotionPreference();

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const handleToggle = (id: string) => {
    setActiveId((prev) => (prev === id ? '' : id));
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      ScrollTrigger.refresh();
      refreshTimerRef.current = null;
    }, isReducedMotion ? 20 : 320);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Expandable Typographic Rows */}
      <div className="lg:col-span-7 border-t border-[#3C414B]">
        {SERVICES.map((service) => {
          const isOpen = activeId === service.id;
          return (
            <div key={service.id} className="border-b border-[#3C414B]">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? `service-panel-${service.id}` : undefined}
                  onClick={() => handleToggle(service.id)}
                  className="w-full py-6 md:py-7 flex items-center justify-between gap-4 text-left group focus-visible:outline-2"
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`font-mono text-xs tracking-[0.14em] transition-colors ${
                        isOpen ? 'text-[#F9ED69]' : 'text-[#92969D] group-hover:text-[#F9ED69]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight transition-colors ${
                        isOpen ? 'text-[#F9ED69]' : 'text-[#F4F3EE] group-hover:text-[#F9ED69]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span className="shrink-0 w-8 h-8 border border-[#3C414B] group-hover:border-[#F9ED69] flex items-center justify-center transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#F9ED69]" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#92969D] group-hover:text-[#F9ED69]" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`service-panel-${service.id}`}
                    initial={isReducedMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={isReducedMotion ? { opacity: 0, height: 0, transition: { duration: 0 } } : { opacity: 0, height: 0 }}
                    transition={
                      isReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: MOTION_EASE.editorial }
                    }
                    className="overflow-hidden"
                  >
                    <div className="pb-7 pl-0 sm:pl-10 pr-2 space-y-5">
                      <p className="font-mono text-[11px] tracking-[0.15em] text-[#92969D] uppercase">
                        {service.discipline}
                      </p>
                      <p className="text-sm md:text-base text-[#F4F3EE]/90 leading-relaxed max-w-2xl">
                        {service.summary}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 font-mono text-xs text-[#92969D]"
                          >
                            <span className="w-1.5 h-1.5 bg-[#F9ED69] shrink-0" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop Associated Visual Composition */}
      <div className="hidden lg:block lg:col-span-5 sticky top-28">
        <div className="border border-[#3C414B] bg-[#17191E] aspect-square flex flex-col justify-between p-6">
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.15em] text-[#92969D] uppercase border-b border-[#3C414B] pb-3">
            <span>CAPABILITY PLATE</span>
            <span className="text-[#F9ED69]">{activeService.number}</span>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <ServiceVisualComposition variant={activeService.graphicVariant} />
          </div>
          <div className="border-t border-[#3C414B] pt-3 flex items-center justify-between font-mono text-[11px] text-[#92969D]">
            <span>{activeService.discipline}</span>
            <span>FRAME / 01</span>
          </div>
        </div>
      </div>
    </div>
  );
};
