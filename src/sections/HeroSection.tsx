import React, { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SITE_META } from '@/data/site';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { MaskedText } from '@/components/motion/MaskedText';
import { Magnet } from '@/components/motion/Magnet';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';
import { useMotionPreference } from '@/providers/MotionProvider';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { isReducedMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (isReducedMotion) return;

      gsap.fromTo(
        '.hero-graphic-plate',
        { opacity: 0, x: 32 },
        { opacity: 1, x: 0, duration: 0.9, delay: 0.2, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-meta-stagger',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, delay: 0.3, ease: 'power3.out' }
      );
    },
    { scope: sectionRef, dependencies: [isReducedMotion] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-5rem)] bg-[#101114] border-b border-[#3C414B] overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle architectural grid background */}
      <div className="absolute inset-0 editorial-grid-bg pointer-events-none opacity-60" aria-hidden="true" />

      {/* Top metadata bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-14 pt-8 md:pt-12 flex items-center justify-between gap-4">
        <div className="hero-meta-stagger flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#92969D] uppercase">
          <GraphicMark variant="registration" size={18} />
          <span>{SITE_META.persona}</span>
          <span className="text-[#3C414B]">/</span>
          <span className="hidden sm:inline">{SITE_META.role}</span>
        </div>

        <div className="hero-meta-stagger font-mono text-[11px] tracking-[0.16em] text-[#92969D] uppercase">
          {SITE_META.location}
        </div>
      </div>

      {/* Main asymmetric hero composition */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-14 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Oversized asymmetric typographic stack */}
        <div className="lg:col-span-8 relative z-20">
          <h1 className="text-hero-display text-[#F4F3EE] uppercase select-none">
            <MaskedText
              text={SITE_META.primaryStatement.join('\n')}
              splitBy="lines"
              scrollTrigger={false}
              className="block"
            />
          </h1>

          <div className="hero-meta-stagger mt-8 md:mt-10 max-w-xl flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-base md:text-lg text-[#92969D] leading-relaxed">
              {SITE_META.secondaryStatement}
            </p>
          </div>

          <div className="hero-meta-stagger mt-8 flex flex-wrap items-center gap-6">
            <Magnet>
              <a
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#work');
                }}
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#F9ED69] text-[#101114] font-mono text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#F4F3EE] transition-colors duration-200"
              >
                <span>SELECTED WORK (04)</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </Magnet>

            <span className="font-mono text-[11px] tracking-[0.15em] text-[#92969D] uppercase">
              EDITION 2026 // SAMPLE PORTFOLIO
            </span>
          </div>
        </div>

        {/* Controlled Yellow & Slate Custom Graphical Artwork */}
        <div className="lg:col-span-4 relative flex items-center justify-center lg:justify-end">
          <div className="hero-graphic-plate relative w-full max-w-[360px] lg:max-w-none aspect-[4/5] bg-[#252A34] border border-[#3C414B] p-6 flex flex-col justify-between">
            {/* Top corner registration */}
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#92969D]">
              <span>FIG. 001</span>
              <span className="text-[#F9ED69]">ACTIVE FRAME</span>
            </div>

            {/* Original SVG geometric & impact artwork */}
            <div className="relative my-4 flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 320 360"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                role="img"
                aria-label="FRAME / 01 geometric yellow and slate editorial emblem"
              >
                {/* Structural hairline cross */}
                <line x1="160" y1="10" x2="160" y2="350" stroke="#3C414B" strokeWidth="1" />
                <line x1="10" y1="180" x2="310" y2="180" stroke="#3C414B" strokeWidth="1" />
                {/* Large yellow tension block */}
                <polygon points="60,80 280,44 250,240 44,210" fill="#F9ED69" />
                {/* Ink silhouette overlay */}
                <polygon points="96,120 232,120 198,296 72,296" fill="#101114" />
                {/* Broken geometric ring */}
                <circle
                  cx="160"
                  cy="180"
                  r="108"
                  stroke="#F4F3EE"
                  strokeWidth="1.5"
                  strokeDasharray="16 10"
                />
                {/* Impact star */}
                <path
                  d="M228 66L235 95L264 102L235 109L228 138L221 109L192 102L221 95L228 66Z"
                  fill="#F4F3EE"
                />
              </svg>
              <div className="absolute bottom-3 right-3">
                <FrameSymbol size={40} variant="deconstructed" />
              </div>
            </div>

            {/* Bottom vertical-feel index */}
            <div className="flex items-center justify-between border-t border-[#3C414B] pt-3 font-mono text-[10px] tracking-[0.16em] text-[#92969D]">
              <span>TOKYO / ZURICH</span>
              <span className="text-[#F4F3EE]">35.6762° N</span>
            </div>
          </div>

          {/* Vertical Japanese editorial annotation */}
          <div
            className="hidden xl:flex writing-vertical items-center gap-3 ml-4 font-mono text-[10px] tracking-[0.22em] text-[#92969D] uppercase select-none"
            aria-hidden="true"
          >
            <span>FRAME / 01 — VISUAL SYSTEM</span>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-14 pb-8 flex items-center justify-between border-t border-[#3C414B]/60 pt-5">
        <span className="font-mono text-[11px] tracking-[0.16em] text-[#92969D] uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#F9ED69] uppercase">
          <span>INDEX 01 — 06</span>
          <GraphicMark variant="speed-lines" size={36} />
        </div>
      </div>
    </section>
  );
};

