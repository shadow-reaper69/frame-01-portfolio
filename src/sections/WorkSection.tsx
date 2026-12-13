import React from 'react';
import { PROJECTS } from '@/data/projects';
import { EditorialHeading } from '@/components/typography/EditorialHeading';
import { ProjectShowcase } from '@/components/projects/ProjectShowcase';

export const WorkSection: React.FC = () => {
  return (
    <section id="work" className="bg-[#101114] border-b border-[#3C414B]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#3C414B]">
          <EditorialHeading
            index="01"
            eyebrow="SELECTED WORK — CONCEPT ARCHIVE"
            title="BUILT WITH INTENTION"
          />
          <p className="font-mono text-xs tracking-[0.14em] text-[#92969D] uppercase max-w-xs md:text-right">
            Four distinct concept studies exploring architecture, apparel, hardware, and sound.
          </p>
        </div>

        <div>
          {PROJECTS.map((project) => (
            <ProjectShowcase key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

