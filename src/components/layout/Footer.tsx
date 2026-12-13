import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_META } from '@/data/site';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

export const Footer: React.FC = () => {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="bg-[#101114] border-t border-[#3C414B] text-[#92969D]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <FrameSymbol size={24} variant="segmented" />
          <div className="font-mono text-xs tracking-[0.12em] uppercase">
            <span className="text-[#F4F3EE]">{SITE_META.brand}</span>
            <span className="mx-2 text-[#3C414B]">/</span>
            <span>{SITE_META.persona} — SAMPLE PORTFOLIO</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
            {SITE_META.location}
          </span>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="inline-flex items-center gap-2 px-3 py-2 border border-[#3C414B] text-[#F4F3EE] hover:border-[#F9ED69] hover:text-[#F9ED69] font-mono text-xs tracking-[0.12em] uppercase transition-colors"
            aria-label="Back to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

