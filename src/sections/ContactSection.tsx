import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { SITE_META } from '@/data/site';
import { FrameSymbol } from '@/components/graphics/FrameSymbol';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { MaskedText } from '@/components/motion/MaskedText';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.sampleEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F9ED69] text-[#101114]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-32">
        {/* Top editorial bar */}
        <div className="flex items-center justify-between border-b border-[#101114]/25 pb-4 mb-12 font-mono text-xs tracking-[0.16em] uppercase">
          <span>05 / CONTACT &amp; INQUIRIES</span>
          <span>REN KAI — FRAME / 01</span>
        </div>

        {/* Bold Yellow-and-Slate Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h2 className="text-hero-display text-[#101114] uppercase">
              <MaskedText
                text={SITE_META.contactHeadline.join('\n')}
                splitBy="lines"
                className="block"
              />
            </h2>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="p-6 bg-[#101114] text-[#F4F3EE] w-full max-w-xs flex items-center justify-between">
              <FrameSymbol size={52} variant="monogram" />
              <div className="text-right font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="block text-[#F9ED69]">FRAME / 01</span>
                <span className="block text-[#92969D] mt-1">TOKYO / ZURICH</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Email & Demo Social Links */}
        <div className="mt-16 pt-10 border-t border-[#101114]/25 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#252A34] mb-3">
              SAMPLE INQUIRY ADDRESS (DEMO)
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${SITE_META.sampleEmail}`}
                className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#101114] underline decoration-2 underline-offset-4 hover:text-[#252A34]"
              >
                {SITE_META.sampleEmail}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101114] text-[#F9ED69] hover:bg-[#252A34] font-mono text-xs tracking-[0.14em] uppercase transition-colors"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div id="contact-demo-links" className="lg:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#252A34]">
                EXTERNAL CHANNELS (EXPLICITLY LABELLED DEMO LINKS)
              </p>
              <GraphicMark variant="directional" size={20} color="#101114" accentColor="#101114" />
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SITE_META.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    title={social.note}
                    className="flex items-center justify-between px-4 py-3 border border-[#101114]/35 hover:bg-[#101114] hover:text-[#F9ED69] font-mono text-xs tracking-[0.14em] uppercase transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

