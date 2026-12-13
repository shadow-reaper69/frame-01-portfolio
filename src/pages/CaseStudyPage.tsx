import React, { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjectBySlug, getNextProject } from '@/data/projects';
import { ProjectVisual } from '@/components/graphics/ProjectVisuals';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { RevealImage } from '@/components/motion/RevealImage';
import { useProjectTransition } from '@/components/motion/ProjectTransition';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const nextPreviewRef = useRef<HTMLDivElement>(null);
  const { startTransition } = useProjectTransition();

  useEffect(() => {
    if (project) {
      document.title = `${project.number} — ${project.title} | FRAME / 01`;
      headingRef.current?.focus();
    } else {
      document.title = 'Case Study Not Found | FRAME / 01';
    }
  }, [project]);

  const handleBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate('/#work');
    }
  };

  if (!project) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center outline-none"
      >
        <p className="font-mono text-xs tracking-[0.18em] text-[#F9ED69] uppercase mb-4">
          404 // ARCHIVE ENTRY MISSING
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-[#F4F3EE] mb-8">
          Case study not found.
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#F9ED69] text-[#101114] font-mono text-xs font-semibold tracking-[0.15em] uppercase"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          <span>RETURN TO INDEX</span>
        </Link>
      </main>
    );
  }

  const nextProject = getNextProject(project.slug);

  return (
    <main id="main-content" tabIndex={-1} className="bg-[#101114] text-[#F4F3EE] outline-none">
      {/* Top Case Study Navigation Bar */}
      <div className="border-b border-[#3C414B] bg-[#17191E]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.15em] uppercase">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-[#92969D] hover:text-[#F9ED69] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span>BACK</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-[#F9ED69]">{project.number}</span>
            <span className="text-[#3C414B]">/</span>
            <span>{project.status}</span>
            <span className="text-[#3C414B]">/</span>
            <span className="text-[#92969D]">{project.year}</span>
          </div>

          <Link to="/#work" className="text-[#92969D] hover:text-[#F4F3EE] transition-colors">
            ALL WORK
          </Link>
        </div>
      </div>

      {/* Hero Header */}
      <header className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 pt-14 md:pt-24 pb-12 border-b border-[#3C414B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F9ED69] uppercase mb-4">
              {project.category} — {project.status}
            </p>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-hero-display text-[#F4F3EE] uppercase outline-none"
            >
              {project.title}
            </h1>
            <p className="mt-6 text-lg md:text-2xl text-[#92969D] max-w-2xl leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 border border-[#3C414B] font-mono text-[11px] tracking-[0.12em] text-[#92969D] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Primary Visual Plate */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-12 md:py-16 border-b border-[#3C414B]">
        <div data-case-study-hero={project.slug}>
          <RevealImage direction="up" className="aspect-[16/9] border border-[#3C414B] bg-[#17191E]">
            <ProjectVisual slug={project.slug} />
          </RevealImage>
        </div>
      </section>

      {/* Editorial Narrative Grid: Overview, Challenge, Art Direction */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-16 md:py-24 border-b border-[#3C414B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#F9ED69] uppercase mb-4">
              <GraphicMark variant="registration" size={18} />
              <span>01 // PROJECT OVERVIEW</span>
            </div>
            <p className="text-base text-[#F4F3EE]/90 leading-relaxed">{project.overview}</p>
          </div>

          <div className="lg:col-span-4">
            <div className="font-mono text-xs tracking-[0.16em] text-[#92969D] uppercase mb-4">
              02 // CREATIVE CHALLENGE
            </div>
            <p className="text-base text-[#92969D] leading-relaxed">{project.challenge}</p>
          </div>

          <div className="lg:col-span-4">
            <div className="font-mono text-xs tracking-[0.16em] text-[#92969D] uppercase mb-4">
              03 // ART DIRECTION
            </div>
            <p className="text-base text-[#92969D] leading-relaxed">{project.artDirection}</p>
          </div>
        </div>
      </section>

      {/* Typography & Colour Exploration */}
      <section className="bg-[#252A34] border-b border-[#3C414B]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs tracking-[0.16em] text-[#F9ED69] uppercase">
              04 // TYPOGRAPHY &amp; COLOUR EXPLORATION
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F4F3EE]">
              {project.typographyAndColour.displayFont}
            </h2>
            <p className="font-mono text-xs tracking-[0.14em] text-[#92969D] uppercase">
              BODY: {project.typographyAndColour.bodyFont}
            </p>
            <p className="text-base text-[#F4F3EE]/90 leading-relaxed max-w-xl">
              {project.typographyAndColour.notes}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.typographyAndColour.swatches.map((swatch) => (
              <div key={swatch.hex} className="border border-[#3C414B] bg-[#101114] p-3">
                <div
                  className="aspect-square w-full mb-3 border border-[#3C414B]/60"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] text-[#F4F3EE] uppercase">{swatch.name}</p>
                <p className="font-mono text-[10px] text-[#92969D] mt-0.5">{swatch.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Implementation & Responsive Website Previews */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-16 md:py-24 border-b border-[#3C414B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs tracking-[0.16em] text-[#F9ED69] uppercase">
              05 // TECHNICAL IMPLEMENTATION
            </span>
            <ul className="space-y-4 border-t border-[#3C414B] pt-4">
              {project.technicalImplementation.map((item, idx) => (
                <li key={item} className="flex items-start gap-3 text-sm md:text-base text-[#F4F3EE]/90">
                  <span className="font-mono text-xs text-[#F9ED69] mt-1">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-[#3C414B]">
              <span className="block font-mono text-xs tracking-[0.16em] text-[#92969D] uppercase mb-3">
                06 // RESPONSIVE ARCHITECTURE
              </span>
              <p className="text-sm md:text-base text-[#92969D] leading-relaxed">
                {project.responsiveNotes}
              </p>
            </div>
          </div>

          {/* Desktop & Mobile Viewport Crop Studies */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
            <div className="sm:col-span-8 border border-[#3C414B] bg-[#17191E] p-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#92969D] pb-2 mb-2 border-b border-[#3C414B]">
                <span className="text-[#F9ED69]">DESKTOP CROP // 1440PX</span>
                <span>16:10</span>
              </div>
              <div className="aspect-[16/10] overflow-hidden">
                <ProjectVisual slug={project.slug} />
              </div>
            </div>

            <div className="sm:col-span-4 border border-[#3C414B] bg-[#17191E] p-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#92969D] pb-2 mb-2 border-b border-[#3C414B]">
                <span className="text-[#F9ED69]">MOBILE CROP // 390PX</span>
                <span>9:14</span>
              </div>
              <div className="aspect-[9/14] overflow-hidden">
                <ProjectVisual slug={project.slug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Concept Outcome */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-16 md:py-24 border-b border-[#3C414B]">
        <div className="max-w-3xl">
          <span className="block font-mono text-xs tracking-[0.16em] text-[#F9ED69] uppercase mb-4">
            07 // FINAL CONCEPT OUTCOME
          </span>
          <p className="font-display text-2xl md:text-4xl font-semibold text-[#F4F3EE] leading-snug">
            {project.outcome}
          </p>
        </div>
      </section>

      {/* Next Project Link */}
      <section className="bg-[#17191E]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="block font-mono text-xs tracking-[0.16em] text-[#92969D] uppercase mb-2">
                NEXT CONCEPT STUDY
              </span>
              <Link
                to={`/work/${nextProject.slug}`}
                onClick={(e) => startTransition(e, nextProject, nextPreviewRef.current)}
                className="group inline-flex items-center gap-4"
              >
                <span className="font-display text-4xl md:text-6xl font-bold text-[#F4F3EE] group-hover:text-[#F9ED69] transition-colors">
                  {nextProject.number} — {nextProject.title}
                </span>
                <ArrowRight
                  className="w-8 h-8 text-[#F9ED69] transition-transform group-hover:translate-x-2"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div
              ref={nextPreviewRef}
              className="w-full md:w-64 aspect-[16/10] border border-[#3C414B] overflow-hidden shrink-0"
            >
              <ProjectVisual slug={nextProject.slug} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CaseStudyPage;
