export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: 'CONCEPT WORK';
  layoutVariant: 'monumental-split' | 'offset-brutal' | 'editorial-band' | 'nocturne-frame';
  description: string;
  overview: string;
  challenge: string;
  artDirection: string;
  typographyAndColour: {
    displayFont: string;
    bodyFont: string;
    notes: string;
    swatches: { name: string; hex: string }[];
  };
  technicalImplementation: string[];
  responsiveNotes: string;
  outcome: string;
  tags: string[];
  accentPalette: {
    surface: string;
    ink: string;
    highlight: string;
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'forme',
    slug: 'forme',
    number: '01',
    title: 'FORME',
    subtitle: 'Architectural Practice & Spatial Monograph',
    category: 'ARCHITECTURE / EDITORIAL WEB',
    year: '2026',
    status: 'CONCEPT WORK',
    layoutVariant: 'monumental-split',
    description:
      'A premium architectural studio website featuring monumental spatial compositions, restrained typography and structural precision.',
    overview:
      'FORME is a concept digital monograph for a Tokyo–Basel architectural practice. Rather than crowding projects into a uniform portfolio grid, the site treats each built work as an architectural elevation—measured in proportions, hairline axes, and deliberate negative space.',
    challenge:
      'Architectural websites frequently suffer from sluggish media carousels and generic gallery templates that strip spatial projects of scale. The challenge was to convey concrete mass and quiet light through pure web layout and disciplined motion.',
    artDirection:
      'Guided by Swiss modular grids and Japanese Ma (間). Full-bleed monochrome elevation plates sit opposite exposed 1px structural rules, vertical index numbers, and restrained caption blocks.',
    typographyAndColour: {
      displayFont: 'Space Grotesk (Tight -0.04em tracking)',
      bodyFont: 'Manrope + IBM Plex Mono annotations',
      notes:
        'Oversized uppercase project numerals establish spatial rhythm while monospaced coordinates anchor architectural drawings.',
      swatches: [
        { name: 'Basalt Deep', hex: '#101114' },
        { name: 'Cast Slate', hex: '#252A34' },
        { name: 'Limestone', hex: '#F4F3EE' },
        { name: 'Survey Mark', hex: '#F9ED69' },
      ],
    },
    technicalImplementation: [
      'CSS Grid 12-column elevation system with exposed 1px hairline rules',
      'GSAP ScrollTrigger directional clip-path reveals synchronized to Lenis',
      'Shared-element Flip expansion from home index to case-study elevation',
      'Zero-CLS responsive aspect-ratio containers across 320px to 1920px',
    ],
    responsiveNotes:
      'On desktop, architectural plates span 7 columns beside a sticky specification rail. On mobile (390px/320px), elevations stack cleanly with vertical coordinate markers converted to horizontal rule headers.',
    outcome:
      'A calm, authoritative digital monograph concept where structure, proportion, and typographic restraint communicate architectural discipline before a single animation plays.',
    tags: ['Swiss Grid', 'GSAP ScrollTrigger', 'Editorial Monograph', 'SVG Elevation'],
    accentPalette: {
      surface: '#17191E',
      ink: '#F4F3EE',
      highlight: '#F9ED69',
    },
  },
  {
    id: 'afterimage',
    slug: 'afterimage',
    number: '02',
    title: 'AFTERIMAGE',
    subtitle: 'High-Contrast Streetwear Lookbook & Drop System',
    category: 'FASHION / INTERACTIVE EXPERIENCE',
    year: '2026',
    status: 'CONCEPT WORK',
    layoutVariant: 'offset-brutal',
    description:
      'A contemporary streetwear brand experience featuring high-contrast editorial compositions and energetic typography.',
    overview:
      'AFTERIMAGE is a concept seasonal lookbook and garment archive for an independent technical apparel label. Inspired by 1990s Tokyo street-press zines and anime sakuga motion smears, the interface pairs stark yellow-on-charcoal contrast with crisp garment specifications.',
    challenge:
      'Streetwear lookbooks often sacrifice legibility and keyboard accessibility for chaotic visual effects. The goal was to channel kinetic energy into sharp, controllable editorial cuts without compromising usability.',
    artDirection:
      'Asymmetric offset plates, diagonal speed-line SVG overlays, halftone texture fields, and bold condensed-feel headline breaks that evoke motion frozen in print.',
    typographyAndColour: {
      displayFont: 'Space Grotesk Bold (Oversized 700)',
      bodyFont: 'IBM Plex Mono & Manrope',
      notes:
        'High-voltage #F9ED69 yellow blocks act as editorial ink stamps against #101114 charcoal surfaces.',
      swatches: [
        { name: 'Carbon Ink', hex: '#101114' },
        { name: 'Signal Yellow', hex: '#F9ED69' },
        { name: 'Raw Concrete', hex: '#252A34' },
        { name: 'Chalk White', hex: '#F4F3EE' },
      ],
    },
    technicalImplementation: [
      'Custom ImpactFrame 4-stage transition sequence on lookbook entry',
      'Pure SVG halftone and radial speed-line compositions (zero heavy video)',
      'Motion-safe interactive garment index with instant reduced-motion fallback',
      'Semantic navigation and keyboard-accessible lookbook plates',
    ],
    responsiveNotes:
      'Desktop uses an overlapping two-column brutalist offset; mobile recomposes into full-bleed contrast bands with oversized garment index numbers.',
    outcome:
      'An energetic yet razor-sharp apparel concept that balances kinetic editorial tension with fast load times and clean mobile ergonomics.',
    tags: ['Impact Frames', 'High Contrast', 'Lookbook System', 'SVG Halftone'],
    accentPalette: {
      surface: '#F9ED69',
      ink: '#101114',
      highlight: '#252A34',
    },
  },
  {
    id: 'mono',
    slug: 'mono',
    number: '03',
    title: 'MONO',
    subtitle: 'Minimal Audio Hardware & Utility Interface',
    category: 'DIGITAL PRODUCT / INTERFACE',
    year: '2025',
    status: 'CONCEPT WORK',
    layoutVariant: 'editorial-band',
    description:
      'A minimal digital product experience focused on functionality, information hierarchy and polished interaction design.',
    overview:
      'MONO is a concept web interface and companion specification site for a pocket-sized modular synthesizer. Every visual decision mirrors physical hardware: tactile detents, clear signal routing diagrams, and zero ornamental clutter.',
    challenge:
      'Translating hardware ergonomics into a browser experience without resorting to skeuomorphic 3D renders or fake glowing knobs.',
    artDirection:
      'Instrument-panel precision. Schematic SVG vector diagrams, strict tabular numerals, hairline borders, and subtle state transitions that feel mechanical and immediate.',
    typographyAndColour: {
      displayFont: 'Space Grotesk Medium',
      bodyFont: 'Manrope + IBM Plex Mono (Tabular)',
      notes:
        'Monospaced parameter readouts align along a strict 8px baseline grid, giving technical specifications editorial clarity.',
      swatches: [
        { name: 'Anodized Slate', hex: '#252A34' },
        { name: 'Matte Chassis', hex: '#101114' },
        { name: 'Silkscreen White', hex: '#F4F3EE' },
        { name: 'LED Amber-Yellow', hex: '#F9ED69' },
      ],
    },
    technicalImplementation: [
      'Interactive SVG signal-path schematic with zero external canvas overhead',
      'Motion (`motion/react`) state transitions tuned to 180ms mechanical detents',
      'Strict TypeScript token architecture for hardware parameter states',
      'Full keyboard & screen-reader support for interactive spec tabs',
    ],
    responsiveNotes:
      'Horizontal signal-chain diagrams automatically re-orient into vertical patch lists below 768px so technical labels remain crisp at 320px.',
    outcome:
      'A disciplined product concept demonstrating how restraint, hierarchy, and tactile micro-interactions elevate utility-driven interfaces.',
    tags: ['Product UI', 'SVG Schematics', 'Design Tokens', 'Micro-Interactions'],
    accentPalette: {
      surface: '#252A34',
      ink: '#F4F3EE',
      highlight: '#F9ED69',
    },
  },
  {
    id: 'nocturne',
    slug: 'nocturne',
    number: '04',
    title: 'NOCTURNE',
    subtitle: 'Experimental Sound Festival & Cultural Archive',
    category: 'CULTURE / ART DIRECTION',
    year: '2025',
    status: 'CONCEPT WORK',
    layoutVariant: 'nocturne-frame',
    description:
      'An experimental music and culture website with cinematic art direction and expressive graphical treatments.',
    overview:
      'NOCTURNE is a concept digital program and listening archive for an annual late-night electronic and electro-acoustic festival. Designed like an exhibition catalog, it pairs atmospheric geometric symbolism with crisp programme schedules.',
    challenge:
      'Conveying sonic depth and nocturnal atmosphere while keeping multi-stage schedules scannable and accessible in low-light environments.',
    artDirection:
      'Broken concentric rings, asymmetric ink silhouettes, vertical Japanese-style stage annotations, and deep charcoal grounds punctuated by rare yellow frequency markers.',
    typographyAndColour: {
      displayFont: 'Space Grotesk (Tight Display)',
      bodyFont: 'Manrope + IBM Plex Mono',
      notes:
        'High-contrast #F4F3EE off-white typography ensures WCAG AA readability over deep #101114 nocturnal backgrounds.',
      swatches: [
        { name: 'Midnight Ground', hex: '#101114' },
        { name: 'Stage Slate', hex: '#252A34' },
        { name: 'Programme Paper', hex: '#F4F3EE' },
        { name: 'Frequency Yellow', hex: '#F9ED69' },
      ],
    },
    technicalImplementation: [
      'Lazy-loaded route bundle with GSAP timeline choreography',
      'Custom SVG acoustic wave and broken-ring symbolic system',
      'Viewport-aware animation activation to preserve battery and frame rate',
      'Accessible programme table and keyboard-navigable stage filters',
    ],
    responsiveNotes:
      'Desktop presents a wide asymmetric stage poster alongside vertical timecodes; mobile collapses into a clean single-column programme with sticky stage headers.',
    outcome:
      'An atmospheric cultural concept that proves expressive art direction and strict accessibility can coexist seamlessly.',
    tags: ['Cultural Archive', 'Symbolic SVG', 'Cinematic Pacing', 'Typography'],
    accentPalette: {
      surface: '#101114',
      ink: '#F4F3EE',
      highlight: '#F9ED69',
    },
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectCaseStudy {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}

