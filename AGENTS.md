# AGENTS.md — FRAME / 01 Portfolio Standards & Collaboration

## 1. Project Identity

- **Brand**: `FRAME / 01`
- **Persona**: `REN KAI` — Independent Creative Developer & Digital Designer
- **Primary Statement**: `DESIGN. DEVELOP. FEEL.`
- **Secondary Statement**: `Digital experiences built with precision, character and intention.`

## 2. Agent Roles & Checkpoints

- **Antigravity**: Creative direction, design research, UI/UX implementation, component development, SVG graphic system, motion choreography, browser visual verification.
- **OpenAI Codex**: Independent architecture review, code quality assessment, animation lifecycle & cleanup review, performance & accessibility audit, bug detection, final production-readiness review.
- **Checkpoints**:
  1. Post-architecture planning (before heavy implementation).
  2. Post-primary implementation (full static + motion site).
  3. Pre-final production delivery (after visual fixes & build verification).
- **Concurrency Rule**: Never allow both agents to edit the same files concurrently. Codex runs in `read-only` sandbox for reviews; Antigravity applies validated fixes.

## 3. Non-Negotiable Design & Anti-Slop Rules

- **Zero emojis** anywhere in UI, navigation, labels, tooltips, or code comments that render to UI.
- **Icons**: Custom original SVG symbols (`FrameSymbol`, `GraphicMark`, `ImpactFrame`) for brand/editorial art; `lucide-react` strictly for functional UI controls (close, external link, copy, motion toggle, back).
- **Color Tokens**:
  - `--bg-deep`: `#101114`
  - `--bg-slate`: `#252A34`
  - `--accent-yellow`: `#F9ED69`
  - `--text-primary`: `#F4F3EE`
  - `--text-muted`: `#92969D`
  - `--border-divider`: `#3C414B`
  - No milk green, no purple-blue gradients, no glassmorphism, no glowing neon borders.
- **Typography**:
  - Display: `Space Grotesk`
  - Body: `Manrope`
  - Metadata: `IBM Plex Mono`

## 4. Technical Architecture & Animation Ownership

- `src/components/graphics/` — Original SVG brand & symbolic system.
- `src/components/motion/` — `MotionProvider`, `ImpactFrame`, `MaskedText`, `RevealImage`, `ProjectTransition`, `SmoothScrollProvider`, `MotionToggle`.
- `src/components/typography/` — `EditorialHeading`.
- `src/components/projects/` — `ProjectShowcase` (4 distinct compositions).
- `src/components/layout/` — `Navbar`, `MobileMenu`, `Footer`, `OpeningSequence`.
- `src/sections/` — `HeroSection`, `WorkSection`, `AboutSection`, `ServicesSection`, `MotionLabSection`, `ContactSection`.
- `src/pages/` — `HomePage`, `CaseStudyPage` (lazy-loaded via `React.lazy`).
- **Animation Ownership**:
  - **GSAP + ScrollTrigger + Flip**: Major timelines, scroll choreography, shared-element transitions, impact-frame sequences. Always scoped with `useGSAP({ scope })` for automatic cleanup.
  - **Lenis**: Synced to `gsap.ticker` with `autoRaf={false}` and `gsap.ticker.lagSmoothing(0)`. Disabled when reduced motion is active.
  - **Motion (`motion/react`)**: UI state transitions (mobile menu, service accordions, copy feedback) wrapped in `<MotionConfig reducedMotion="user">`.
  - **CSS**: Lightweight hover/focus transitions.

## 5. Testing & Verification Requirements

- `npx tsc --noEmit` (strict TypeScript, zero errors).
- `npm run build` (clean Vite production build).
- Browser inspection at `1920x1080`, `1440x900`, `1280x720`, `768x1024`, `390x844`, `320px`.
- Keyboard navigation, Escape-key handling, `prefers-reduced-motion` / MotionToggle verification, zero console errors.
