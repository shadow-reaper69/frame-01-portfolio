import React from 'react';
import { EditorialHeading } from '@/components/typography/EditorialHeading';
import { ServiceIndex } from '@/components/ui/ServiceIndex';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="bg-[#101114] border-b border-[#3C414B]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-28">
        <div className="mb-12 md:mb-16">
          <EditorialHeading
            index="03"
            eyebrow="CAPABILITIES & DISCIPLINES"
            title="SERVICES INDEX"
          />
        </div>

        <ServiceIndex />
      </div>
    </section>
  );
};

