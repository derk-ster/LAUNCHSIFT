export const motionDurations = {
  fast: 0.2,
  normal: 0.35,
  slow: 0.6,
} as const;

export const motionEasings = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  smooth: [0.16, 1, 0.3, 1] as const,
};

export const smoothTransition = {
  duration: motionDurations.normal,
  ease: motionEasings.smooth,
};

export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: motionDurations.normal, ease: motionEasings.out },
};

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};
