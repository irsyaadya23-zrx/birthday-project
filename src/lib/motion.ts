import type { Transition, Variants } from "framer-motion";

/** Easing & spring presets supaya seluruh scene terasa konsisten. */
export const EASE_SOFT = [0.4, 0, 0.2, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const SPRING_SOFT: Transition = { type: "spring", stiffness: 120, damping: 16, mass: 0.9 };
export const SPRING_BOUNCY: Transition = { type: "spring", stiffness: 220, damping: 13, mass: 0.8 };
export const SPRING_GENTLE: Transition = { type: "spring", stiffness: 70, damping: 14, mass: 1 };

export const stagger = (children = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: children, delayChildren: delay } },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

export const popWord: Variants = {
  hidden: { opacity: 0, y: 34, scale: 0.7, rotate: -4 },
  show: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: SPRING_BOUNCY },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: SPRING_BOUNCY },
};

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Pseudo-random deterministik (aman untuk SSR / hydration). */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const HEART_D =
  "M12 21s-7.5-4.6-9.5-9.2C1 8 3.3 4.5 6.8 4.5c2 0 3.7 1.1 5.2 3 1.5-1.9 3.2-3 5.2-3 3.5 0 5.8 3.5 4.3 7.3C19.5 16.4 12 21 12 21z";
export const SPARKLE_D = "M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z";
