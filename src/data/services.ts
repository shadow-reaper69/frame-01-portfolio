export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  discipline: string;
  summary: string;
  deliverables: string[];
  graphicVariant: 'architecture' | 'identity' | 'landing' | 'motion' | 'interface';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'creative-web-dev',
    number: '01',
    title: 'Creative Web Development',
    discipline: 'ENGINEERING / FRONTEND',
    summary:
      'Bespoke interactive websites engineered from scratch with React, TypeScript, GSAP, and disciplined semantic markup. Built for tactile responsiveness and sub-second perceived performance.',
    deliverables: [
      'Custom frontend architecture',
      'Scroll-driven narrative systems',
      'Accessible keyboard & screen-reader support',
      'Production performance optimization',
    ],
    graphicVariant: 'architecture',
  },
  {
    id: 'portfolio-branding',
    number: '02',
    title: 'Portfolio & Personal Branding',
    discipline: 'DIRECTION / IDENTITY',
    summary:
      'Distinctive digital identities for studios, architects, photographers, and independent practitioners who refuse to look like a template.',
    deliverables: [
      'Typographic & grid systems',
      'Original SVG symbolic language',
      'Editorial case-study architecture',
      'Art-directed visual hierarchy',
    ],
    graphicVariant: 'identity',
  },
  {
    id: 'landing-pages',
    number: '03',
    title: 'Landing Page Development',
    discipline: 'LAUNCH / EDITORIAL',
    summary:
      'High-contrast product and campaign pages designed with clear reading rhythm, intentional negative space, and decisive calls to action.',
    deliverables: [
      'Asymmetric responsive layouts',
      'Conversion-focused content hierarchy',
      'Lightweight interactive states',
      'Cross-viewport QA (320px–1920px)',
    ],
    graphicVariant: 'landing',
  },
  {
    id: 'motion-interactive',
    number: '04',
    title: 'Motion & Interactive Experiences',
    discipline: 'CHOREOGRAPHY / SAKUGA',
    summary:
      'Purposeful motion direction combining GSAP timelines, shared-element transitions, and Japanese impact-frame cuts that respect user motion preferences.',
    deliverables: [
      'Centralized motion systems',
      'GSAP ScrollTrigger & Flip choreography',
      'SVG masking & directional reveals',
      'Reduced-motion & touch fallbacks',
    ],
    graphicVariant: 'motion',
  },
  {
    id: 'ui-ux-implementation',
    number: '05',
    title: 'UI/UX Implementation',
    discipline: 'SYSTEMS / CRAFT',
    summary:
      'Translating complex design files into maintainable, tokenized component libraries with strict TypeScript contracts and zero visual drift.',
    deliverables: [
      'Design token architecture',
      'Accessible interactive primitives',
      'Responsive component systems',
      'Documentation & handoff',
    ],
    graphicVariant: 'interface',
  },
];

