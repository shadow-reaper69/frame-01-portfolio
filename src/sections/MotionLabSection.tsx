import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { EditorialHeading } from '@/components/typography/EditorialHeading';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { GraphicMark, type GraphicMarkVariant } from '@/components/graphics/GraphicMark';
import { ImpactFrame } from '@/components/motion/ImpactFrame';
import { useMotionPreference } from '@/providers/MotionProvider';

const GEOMETRY_LAYERS: { id: GraphicMarkVariant; label: string }[] = [
  { id: 'crosshair', label: 'CROSSHAIR' },
  { id: 'broken-ring', label: 'BROKEN RING' },
  { id: 'halftone', label: 'HALFTONE' },
  { id: 'impact-star', label: 'IMPACT STAR' },
];

export const MotionLabSection: React.FC = () => {
  const { isReducedMotion } = useMotionPreference();

  // Experiment A: Kinetic Typography state
  const [trackingShift, setTrackingShift] = useState(0);
  const [kineticActive, setKineticActive] = useState(false);

  // Experiment B: Symbolic Geometry state
  const [activeLayer, setActiveLayer] = useState<GraphicMarkVariant>('broken-ring');
  const [rotationDeg, setRotationDeg] = useState(0);

  // Experiment C: Impact Sequence state
  const [impactRunning, setImpactRunning] = useState(false);

  // Pause kinetic experiment if section leaves viewport
  const labRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = labRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) {
          setKineticActive(false);
          setImpactRunning(false);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerKineticPulse = () => {
    if (isReducedMotion) {
      setKineticActive((prev) => !prev);
      return;
    }
    setKineticActive(true);
    setTrackingShift((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <section
      id="motion-lab"
      ref={labRef}
      className="bg-[#17191E] border-b border-[#3C414B]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#3C414B] mb-12">
          <EditorialHeading
            index="04"
            eyebrow="EXPERIMENTAL LABORATORY"
            title="STUDIES IN MOTION / 001"
          />
          <p className="font-mono text-xs tracking-[0.12em] text-[#92969D] max-w-sm md:text-right">
            Opt-in interactive studies. Paused automatically outside viewport; accessible static
            states provided when reduced motion is active.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Experiment A — Kinetic Typography */}
          <article className="bg-[#101114] border border-[#3C414B] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#92969D] mb-6">
                <span className="text-[#F9ED69]">STUDY A</span>
                <span>KINETIC TYPOGRAPHY</span>
              </div>

              <div className="h-48 border border-[#3C414B] bg-[#252A34]/40 flex flex-col items-center justify-center p-4 overflow-hidden select-none">
                <div
                  className="font-display text-3xl md:text-4xl font-bold uppercase text-[#F4F3EE] transition-all duration-500"
                  style={{
                    letterSpacing:
                      isReducedMotion || trackingShift === 0 ? '-0.03em' : '0.16em',
                    transform:
                      isReducedMotion || !kineticActive
                        ? 'none'
                        : 'skewX(-6deg) scaleY(1.04)',
                    color: kineticActive && trackingShift === 1 ? '#F9ED69' : '#F4F3EE',
                  }}
                >
                  SAKUGA / 01
                </div>
                <span className="mt-3 font-mono text-[10px] tracking-[0.16em] text-[#92969D] uppercase">
                  {isReducedMotion
                    ? 'STATIC MODE — TRACKING LOCKED'
                    : trackingShift === 1
                    ? 'EXPANDED TENSION'
                    : 'COMPRESSED BASELINE'}
                </span>
              </div>

              <p className="mt-5 text-sm text-[#92969D] leading-relaxed">
                Controlled letter-spacing and axial shear transition demonstrating typographic
                anticipation without layout shift.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#3C414B] flex items-center justify-between">
              <button
                type="button"
                onClick={triggerKineticPulse}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#3C414B] hover:border-[#F9ED69] hover:text-[#F9ED69] font-mono text-xs tracking-[0.14em] uppercase transition-colors"
              >
                <Play className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{trackingShift === 1 ? 'SETTLE TYPE' : 'TRIGGER TENSION'}</span>
              </button>
              <span className="font-mono text-[10px] text-[#92969D]">CSS TRANSFORM</span>
            </div>
          </article>

          {/* Experiment B — Symbolic Geometry */}
          <article className="bg-[#101114] border border-[#3C414B] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#92969D] mb-6">
                <span className="text-[#F9ED69]">STUDY B</span>
                <span>SYMBOLIC GEOMETRY</span>
              </div>

              <div className="h-48 border border-[#3C414B] bg-[#252A34]/40 flex items-center justify-center relative overflow-hidden">
                <div
                  className="transition-transform duration-500 ease-out"
                  style={{
                    transform: isReducedMotion ? 'none' : `rotate(${rotationDeg}deg)`,
                  }}
                >
                  <GraphicMark variant={activeLayer} size={112} />
                </div>
                <div className="absolute bottom-3 right-3">
                  <FrameSymbol size={24} variant="monogram" />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {GEOMETRY_LAYERS.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => {
                      setActiveLayer(layer.id);
                      if (!isReducedMotion) {
                        setRotationDeg((prev) => prev + 45);
                      }
                    }}
                    className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase border transition-colors ${
                      activeLayer === layer.id
                        ? 'border-[#F9ED69] bg-[#F9ED69] text-[#101114] font-semibold'
                        : 'border-[#3C414B] text-[#92969D] hover:text-[#F4F3EE]'
                    }`}
                  >
                    {layer.label}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-sm text-[#92969D] leading-relaxed">
                Composable SVG symbol matrix built on a shared 64-unit coordinate grid and
                consistent stroke weights.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#3C414B] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRotationDeg(0)}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#92969D] hover:text-[#F9ED69] uppercase transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>RESET AXIS</span>
              </button>
              <span className="font-mono text-[10px] text-[#92969D]">VECTOR SVG</span>
            </div>
          </article>

          {/* Experiment C — Impact Sequence */}
          <article className="bg-[#101114] border border-[#3C414B] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#92969D] mb-6">
                <span className="text-[#F9ED69]">STUDY C</span>
                <span>IMPACT SEQUENCE</span>
              </div>

              <div className="h-48 border border-[#3C414B] bg-[#252A34]/40 relative overflow-hidden flex items-center justify-center">
                {impactRunning && !isReducedMotion ? (
                  <ImpactFrame
                    active={impactRunning}
                    variant="study"
                    label="STUDY C // IMPACT"
                    onComplete={() => setImpactRunning(false)}
                  />
                ) : (
                  <div className="text-center px-4">
                    <GraphicMark variant="impact-star" size={56} className="mx-auto mb-3" />
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#92969D] uppercase">
                      {isReducedMotion
                        ? 'STATIC: ANTICIPATION → IMPACT → RELEASE → SETTLE'
                        : 'READY TO FIRE 4-STAGE CUT'}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-5 text-sm text-[#92969D] leading-relaxed">
                User-triggered 4-stage editorial cut: anticipation line, yellow-charcoal graphic
                burst, diagonal mask release, and clean settlement.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#3C414B] flex items-center justify-between">
              <button
                type="button"
                disabled={isReducedMotion || impactRunning}
                onClick={() => setImpactRunning(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F9ED69] text-[#101114] font-mono text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#F4F3EE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Play className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{isReducedMotion ? 'REDUCED MOTION' : 'RUN IMPACT CUT'}</span>
              </button>
              <span className="font-mono text-[10px] text-[#92969D]">GSAP + CLIP</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

