import React from 'react';
import { SITE_META } from '@/data/site';
import { EditorialHeading } from '@/components/typography/EditorialHeading';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { MaskedText } from '@/components/motion/MaskedText';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[#252A34] border-b border-[#3C414B]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-32">
        {/* Top magazine index */}
        <div className="flex items-center justify-between border-b border-[#3C414B] pb-4 mb-12 font-mono text-xs tracking-[0.16em] text-[#92969D] uppercase">
          <span>
            <span className="text-[#F9ED69]">02</span> / PHILOSOPHY &amp; PRACTICE
          </span>
          <span>REN KAI — PROFILE</span>
        </div>

        {/* Large editorial statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-9">
            <MaskedText
              text={SITE_META.aboutStatement}
              as="h2"
              className="text-section-display text-[#F4F3EE] uppercase"
            />
          </div>

          <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-4 pt-2">
            <GraphicMark variant="crosshair" size={44} />
            <span className="writing-vertical hidden lg:block font-mono text-[11px] tracking-[0.2em] text-[#92969D] uppercase mt-6">
              間 // MA — CHARGED SPACE
            </span>
          </div>
        </div>

        {/* Magazine spread body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-14 pt-12 border-t border-[#3C414B] items-start">
          {/* Symbolic illustration column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="p-8 bg-[#101114] border border-[#3C414B] flex flex-col items-center justify-center aspect-[4/3]">
              <FrameSymbol size={88} variant="segmented" />
              <div className="mt-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#92969D] uppercase">
                <span className="w-2 h-2 bg-[#F9ED69]" aria-hidden="true" />
                <span>PRECISION + CHARACTER</span>
              </div>
            </div>

            <div className="font-mono text-xs text-[#92969D] space-y-2 border-l-2 border-[#F9ED69] pl-4">
              <p className="text-[#F4F3EE] uppercase tracking-[0.12em]">PRACTICE FOCUS</p>
              <p>Swiss Editorial Grids</p>
              <p>Japanese Typographic Rhythm</p>
              <p>Sakuga-Inspired Motion Direction</p>
            </div>
          </div>

          {/* Credible developer narrative */}
          <div className="lg:col-span-8 space-y-6 max-w-2xl">
            <EditorialHeading
              as="h3"
              eyebrow="INDEPENDENT PRACTICE"
              title="Engineering as editorial craft."
              animate={false}
              className="mb-4"
            />
            <p className="text-base md:text-lg text-[#F4F3EE]/90 leading-relaxed">
              I am Ren Kai, an independent creative developer and digital designer working between
              typographic discipline and expressive frontend engineering. My work treats the browser
              as an editorial surface—where proportion, pacing, and tactile response matter as
              much as clean architecture.
            </p>
            <p className="text-base text-[#92969D] leading-relaxed">
              Rather than layering decorative effects onto generic templates, each project starts
              with structural clarity: readable hierarchy, accessible interaction, and static
              compositions that hold their own before a single frame animates. Motion is introduced
              only when it sharpens orientation, storytelling, or feel.
            </p>

            <div className="pt-6 border-t border-[#3C414B] grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs">
              <div>
                <span className="block text-[#92969D] mb-1">DISCIPLINE</span>
                <span className="text-[#F4F3EE]">Frontend &amp; Art Direction</span>
              </div>
              <div>
                <span className="block text-[#92969D] mb-1">STACK</span>
                <span className="text-[#F4F3EE]">React, TS, GSAP, SVG</span>
              </div>
              <div>
                <span className="block text-[#92969D] mb-1">AVAILABILITY</span>
                <span className="text-[#F9ED69]">Select Commissions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

