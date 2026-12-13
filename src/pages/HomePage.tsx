import React, { useEffect } from 'react';
import { HeroSection } from '@/sections/HeroSection';
import { WorkSection } from '@/sections/WorkSection';
import { AboutSection } from '@/sections/AboutSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { MotionLabSection } from '@/sections/MotionLabSection';
import { ContactSection } from '@/sections/ContactSection';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = 'FRAME / 01 — REN KAI | Creative Developer & Digital Designer';
  }, []);

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <ServicesSection />
      <MotionLabSection />
      <ContactSection />
    </main>
  );
};

export default HomePage;

