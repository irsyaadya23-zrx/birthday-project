"use client";

import { motion, type Variants } from "framer-motion";

export type FlameState = "lit" | "blowing" | "out";

const variants: Variants = {
  lit: {
    opacity: 1,
    scaleY: [1, 1.14, 0.94, 1.08, 1],
    scaleX: [1, 0.92, 1.05, 0.95, 1],
    rotate: [-2, 3, -2, 2.5, -2],
    x: 0,
    transition: { duration: 1.3, repeat: Infinity, ease: "easeInOut" },
  },
  blowing: {
    opacity: [1, 1, 0.9, 0.6],
    scaleY: [1, 0.9, 0.55, 0.22],
    scaleX: [1, 0.85, 0.6, 0.35],
    rotate: [-2, 26, 48, 64],
    x: [0, 3, 6, 9],
    transition: { duration: 1.5, ease: "easeIn", times: [0, 0.3, 0.7, 1] },
  },
  out: {
    opacity: 0,
    scaleY: 0,
    scaleX: 0,
    transition: { duration: 0.2 },
  },
};

/**
 * Api lilin (di dalam <svg>). Titik (x, y) adalah posisi sumbu.
 * Tiga lapisan: luar, tengah, inti — supaya tampak hidup saat berkedip.
 */
export default function CandleFlame({ x, y, state }: { x: number; y: number; state: FlameState }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* glow hangat */}
      <motion.circle
        cx={0}
        cy={-22}
        r={34}
        fill="url(#flameGlow)"
        initial={false}
        animate={
          state === "lit"
            ? { opacity: [0.75, 1, 0.8], scale: [1, 1.1, 1] }
            : { opacity: 0, scale: 0.5 }
        }
        transition={state === "lit" ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.9 }}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      <motion.g
        variants={variants}
        initial="lit"
        animate={state}
        style={{ originX: 0.5, originY: 1 }}
      >
        <path d="M0 0 C-12 -6 -14 -22 -3 -38 C-1 -42 0 -46 1 -50 C6 -40 14 -30 12 -16 C11 -6 5 -1 0 0Z" fill="url(#flameOuter)" />
        <path d="M0 -1 C-7 -5 -8 -15 -1 -26 C1 -29 2 -31 2 -33 C6 -26 9 -19 7 -12 C6 -5 3 -2 0 -1Z" fill="#FFE49A" />
        <ellipse cx="0.5" cy="-8" rx="3.2" ry="5.5" fill="#FFFDF2" />
      </motion.g>
    </g>
  );
}

export function FlameDefs() {
  return (
    <>
      <radialGradient id="flameGlow">
        <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.85" />
        <stop offset="0.5" stopColor="#FFC987" stopOpacity="0.35" />
        <stop offset="1" stopColor="#FFC987" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#FF8A5B" />
        <stop offset="0.55" stopColor="#FFB347" />
        <stop offset="1" stopColor="#FFD86B" />
      </linearGradient>
    </>
  );
}
