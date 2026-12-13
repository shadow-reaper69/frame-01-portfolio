# DESIGN_REFERENCES.md — Research & Synthesis

## 1. Researched Sources & Techniques

- **Japanese Editorial & Swiss Typography (Codrops / Brutalist Websites / Save.design)**:
  - _Technique_: Combining `writing-mode: vertical-rl` (_tategaki_) metadata annotations with oversized grotesque Latin display typography (_yokogaki_) and hairline `1px` structural grid dividers (`#3C414B`).
  - _Application_: Hero vertical registration column, About section editorial spread (`GOOD DESIGN IS FELT BEFORE IT IS UNDERSTOOD.`), and asymmetric project indexing.
- **Anime Sakuga Impact Frames**:
  - _Technique_: High-contrast 4-stage editorial cut (Anticipation -> Impact -> Release -> Settlement) using angular ink silhouettes, radial speed lines, halftone dot matrices, and `#F9ED69` / `#101114` contrast bursts without strobe/flash hazards.
  - _Application_: `ImpactFrame` component triggered only at key storytelling moments (Opening sequence, Hero reveal, Project case-study entry, and Experiment C in the Motion Lab).
- **GSAP + ScrollTrigger + Flip + Lenis (gsap.com / lenis.darkroom.engineering)**:
  - _Technique_: Using `@gsap/react` `useGSAP()` with `{ scope }` for strict-mode-safe cleanup; syncing `ReactLenis` (`autoRaf={false}`) to `gsap.ticker` with `lagSmoothing(0)`; using `Flip.getState()` / `Flip.from()` or coordinated shared-element overlay transitions between project previews and case studies.
  - _Application_: `SmoothScrollProvider`, `RevealImage` clip-path reveals, and `ProjectTransition`.
- **React Bits (reactbits.dev)**:
  - _Evaluated_: `SplitText` (GSAP-based character/word split reveal), `FadeContent` (scroll fade/translate), `Magnet` (subtle magnetic CTA pull on desktop pointer), `CountUp` (for subtle index counters if needed).
  - _Selection_: Adapted `SplitText`, `FadeContent`, and `Magnet` source patterns into our TypeScript + Tailwind architecture, stripped of default demo styling and integrated with `MotionProvider` so they respect both OS `prefers-reduced-motion` and the in-app `MotionToggle`.
  - _License_: React Bits components are MIT-licensed copy-paste source components.

## 2. Original Assets & Media

- All brand symbols, impact-frame vectors, geometric diagrams, and case-study visual compositions are original SVG/Canvas/CSS artwork created specifically for `FRAME / 01`, avoiding stock developer illustrations or unverified third-party media.
