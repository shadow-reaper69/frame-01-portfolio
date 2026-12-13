import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectCaseStudy } from '@/data/projects';
import { ProjectVisual } from '@/components/graphics/ProjectVisuals';
import { GraphicMark } from '@/components/graphics/GraphicMark';
import { RevealImage } from '@/components/motion/RevealImage';
import { useProjectTransition } from '@/components/motion/ProjectTransition';

interface ProjectShowcaseProps {
  project: ProjectCaseStudy;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ project }) => {
  const previewRef = useRef<HTMLDivElement>(null);
  const { startTransition } = useProjectTransition();

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    startTransition(e, project, previewRef.current);
  };

  // Layout 01: Monumental Split — 8-col architectural plate + 4-col sticky-style spec rail
  if (project.layoutVariant === 'monumental-split') {
    return (
      <article className="py-12 md:py-20 border-b border-[#3C414B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <Link
              to={`/work/${project.slug}`}
              onClick={handleEnter}
              className="group block focus-visible:outline-2"
              aria-label={`View case study ${project.number}: ${project.title}`}
            >
              <div
                ref={previewRef}
                className="relative aspect-[16/10] bg-[#17191E] border border-[#3C414B] overflow-hidden"
              >
                <RevealImage direction="up" className="w-full h-full">
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual slug={project.slug} />
                  </div>
                </RevealImage>
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#101114]/90 border border-[#3C414B] font-mono text-[10px] tracking-[0.16em] text-[#F9ED69] uppercase">
                  {project.status}
                </div>
              </div>
            </Link>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between h-full pt-2">
            <div>
              <div className="flex items-center justify-between border-b border-[#3C414B] pb-3 mb-6 font-mono text-xs tracking-[0.14em] text-[#92969D]">
                <span className="text-[#F9ED69] font-semibold">{project.number}</span>
                <span>{project.year}</span>
              </div>
              <p className="font-mono text-[11px] tracking-[0.15em] text-[#92969D] uppercase mb-3">
                {project.category}
              </p>
              <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#F4F3EE] mb-4">
                {project.title}
              </h3>
              <p className="text-sm md:text-base text-[#92969D] leading-relaxed mb-8">
                {project.description}
              </p>
            </div>

            <Link
              to={`/work/${project.slug}`}
              onClick={handleEnter}
              className="group inline-flex items-center justify-between w-full px-5 py-4 border border-[#3C414B] hover:border-[#F9ED69] hover:bg-[#F9ED69] hover:text-[#101114] transition-colors duration-200 font-mono text-xs tracking-[0.16em] uppercase"
            >
              <span>EXAMINE CASE STUDY</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Layout 02: Offset Brutal — High-contrast yellow accent header bar + offset left meta & right plate
  if (project.layoutVariant === 'offset-brutal') {
    return (
      <article className="py-12 md:py-20 border-b border-[#3C414B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-6 flex items-baseline gap-5">
            <span className="font-display text-5xl md:text-7xl font-bold text-[#F9ED69] leading-none">
              {project.number}
            </span>
            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-[#92969D] uppercase mb-1">
                {project.status} // {project.category}
              </span>
              <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#F4F3EE]">
                {project.title}
              </h3>
            </div>
          </div>
          <div className="lg:col-span-6 lg:text-right font-mono text-xs tracking-[0.15em] text-[#92969D]">
            YEAR — {project.year}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 order-2 lg:order-1">
            <div className="p-6 bg-[#252A34] border-l-4 border-[#F9ED69]">
              <p className="text-sm md:text-base text-[#F4F3EE] leading-relaxed mb-6">
                {project.description}
              </p>
              <Link
                to={`/work/${project.slug}`}
                onClick={handleEnter}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#F9ED69] hover:underline uppercase"
              >
                <span>OPEN LOOKBOOK STUDY</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            <Link
              to={`/work/${project.slug}`}
              onClick={handleEnter}
              className="group block"
              aria-label={`View case study ${project.number}: ${project.title}`}
            >
              <div
                ref={previewRef}
                className="relative aspect-[16/9] border border-[#3C414B] overflow-hidden"
              >
                <RevealImage direction="left" className="w-full h-full">
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual slug={project.slug} />
                  </div>
                </RevealImage>
              </div>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Layout 03: Editorial Band — Full-width schematic plate with suspended bottom typographic band
  if (project.layoutVariant === 'editorial-band') {
    return (
      <article className="py-12 md:py-20 border-b border-[#3C414B]">
        <Link
          to={`/work/${project.slug}`}
          onClick={handleEnter}
          className="group block mb-8"
          aria-label={`View case study ${project.number}: ${project.title}`}
        >
          <div
            ref={previewRef}
            className="relative aspect-[16/8] md:aspect-[21/9] bg-[#252A34] border border-[#3C414B] overflow-hidden"
          >
            <RevealImage direction="right" className="w-full h-full">
              <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <ProjectVisual slug={project.slug} />
              </div>
            </RevealImage>
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-[#101114]/90 border border-[#3C414B] font-mono text-[10px] tracking-[0.16em] text-[#F4F3EE] uppercase">
              {project.status} — {project.year}
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-2 font-mono text-xs tracking-[0.16em] text-[#F9ED69]">
            [ {project.number} ]
          </div>
          <div className="md:col-span-4">
            <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#F4F3EE] mb-2">
              {project.title}
            </h3>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#92969D] uppercase">
              {project.category}
            </p>
          </div>
          <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-sm md:text-base text-[#92969D] max-w-md leading-relaxed">
              {project.description}
            </p>
            <Link
              to={`/work/${project.slug}`}
              onClick={handleEnter}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-3 border border-[#3C414B] hover:border-[#F9ED69] hover:text-[#F9ED69] font-mono text-xs tracking-[0.15em] uppercase transition-colors"
            >
              <span>READ STUDY</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Layout 04: Nocturne Frame — Vertical annotation rail + nocturnal plate + symbolic mark
  return (
    <article className="py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-1 hidden lg:flex flex-col justify-between items-center py-2 border-r border-[#3C414B]">
          <span className="writing-vertical font-mono text-[11px] tracking-[0.2em] text-[#92969D] uppercase">
            {project.status} // {project.year}
          </span>
          <GraphicMark variant="broken-ring" size={32} />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between py-2">
          <div>
            <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.15em]">
              <span className="px-2 py-0.5 bg-[#F9ED69] text-[#101114] font-semibold">
                {project.number}
              </span>
              <span className="text-[#92969D] uppercase">{project.category}</span>
            </div>
            <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#F4F3EE] mb-5">
              {project.title}
            </h3>
            <p className="text-sm md:text-base text-[#92969D] leading-relaxed mb-8">
              {project.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-[#3C414B]">
            <Link
              to={`/work/${project.slug}`}
              onClick={handleEnter}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#F4F3EE] hover:text-[#F9ED69] uppercase transition-colors"
            >
              <span>ENTER ARCHIVE STUDY</span>
              <ArrowUpRight className="w-4 h-4 text-[#F9ED69]" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <span className="font-mono text-xs text-[#92969D] lg:hidden">{project.year}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Link
            to={`/work/${project.slug}`}
            onClick={handleEnter}
            className="group block h-full"
            aria-label={`View case study ${project.number}: ${project.title}`}
          >
            <div
              ref={previewRef}
              className="relative aspect-[16/11] h-full bg-[#101114] border border-[#3C414B] overflow-hidden"
            >
              <RevealImage direction="up" className="w-full h-full">
                <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                  <ProjectVisual slug={project.slug} />
                </div>
              </RevealImage>
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
};

