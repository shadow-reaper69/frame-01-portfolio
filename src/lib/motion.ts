export const MOTION_TIMING = {
  micro: 0.18,
  hover: 0.26,
  reveal: 0.65,
  major: 0.9,
  opening: 1.35,
  impactFrame: 0.42,
} as const;

export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  snap: [0.16, 1, 0.3, 1] as const,
  gsapEditorial: 'power3.out',
  gsapSnap: 'expo.out',
  gsapInOut: 'power2.inOut',
} as const;

export const MOTION_STAGGER = {
  tight: 0.04,
  normal: 0.07,
  editorial: 0.1,
} as const;

