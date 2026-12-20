"use client";

import { motion } from "framer-motion";
import { Blush, Eyes, Mouth, type Mood } from "./MascotParts";

const WHITE = "#FFFFFF";
const EDGE = "#F2BBD3";
const PINK = "#F8A8C8";
const INNER = "#FFC4DC";

/** White Bunny — telinga panjang yang bergoyang, aksen pink, mulut bernyanyi. */
export default function BunnyMascot({ mood = "idle", className }: { mood?: Mood; className?: string }) {
  const excited = mood !== "idle";
  const bounce = excited ? 0.7 : 1.7;
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label="Maskot kelinci putih" style={{ overflow: "visible" }}>
      <ellipse cx="100" cy="238" rx="58" ry="9" fill="#E879A9" opacity=".2" />

      <motion.g
        animate={{ y: excited ? [0, -9, 0] : [0, -4, 0], scaleY: excited ? [1, 1.03, 0.97, 1] : 1 }}
        transition={{ duration: bounce, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* kaki */}
        <ellipse cx="72" cy="226" rx="23" ry="13" fill={WHITE} stroke={EDGE} strokeWidth="2.5" />
        <ellipse cx="128" cy="226" rx="23" ry="13" fill={WHITE} stroke={EDGE} strokeWidth="2.5" />
        <ellipse cx="72" cy="228" rx="9" ry="6" fill={INNER} />
        <ellipse cx="128" cy="228" rx="9" ry="6" fill={INNER} />

        {/* lengan */}
        <motion.ellipse
          cx="48"
          cy="188"
          rx="12"
          ry="25"
          fill={WHITE}
          stroke={EDGE}
          strokeWidth="2.5"
          animate={{ rotate: mood === "happy" ? [20, -60, 20] : excited ? [14, -12, 14] : [8, 0, 8] }}
          transition={{ duration: mood === "happy" ? 0.6 : 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          style={{ originX: 0.5, originY: 0.1, rotate: 14 }}
        />
        <motion.ellipse
          cx="152"
          cy="188"
          rx="12"
          ry="25"
          fill={WHITE}
          stroke={EDGE}
          strokeWidth="2.5"
          animate={{ rotate: mood === "happy" ? [-20, 60, -20] : excited ? [-14, 12, -14] : [-8, 0, -8] }}
          transition={{ duration: mood === "happy" ? 0.6 : 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.05 }}
          style={{ originX: 0.5, originY: 0.1, rotate: -14 }}
        />

        {/* badan */}
        <ellipse cx="100" cy="190" rx="48" ry="48" fill={WHITE} stroke={EDGE} strokeWidth="2.5" />
        <ellipse cx="100" cy="200" rx="28" ry="30" fill="#FFF0F6" />
        {/* dasi kupu-kupu pink */}
        <path d="M100 152 L76 140 Q70 152 86 158 Z M100 152 L124 140 Q130 152 114 158 Z" fill={PINK} stroke="#E879A9" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="100" cy="152" r="6" fill="#E879A9" />

        {/* kepala */}
        <motion.g
          animate={{ rotate: excited ? [6, -6, 6] : [3, -3, 3], y: excited ? [0, 2, 0] : 0 }}
          transition={{ duration: excited ? 1.1 : 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          style={{ originX: 0.5, originY: 0.95 }}
        >
          {/* telinga */}
          <motion.g
            animate={{ rotate: excited ? [-9, 5, -9] : [-4, 1, -4] }}
            transition={{ duration: excited ? 0.9 : 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: 0.5, originY: 1 }}
          >
            <ellipse cx="68" cy="34" rx="17" ry="46" fill={WHITE} stroke={EDGE} strokeWidth="2.5" transform="rotate(-9 68 34)" />
            <ellipse cx="68" cy="38" rx="8.5" ry="32" fill={INNER} transform="rotate(-9 68 38)" />
          </motion.g>
          <motion.g
            animate={{ rotate: excited ? [8, -4, 8] : [5, -1, 5] }}
            transition={{ duration: excited ? 0.9 : 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            style={{ originX: 0.5, originY: 1 }}
          >
            <ellipse cx="132" cy="34" rx="17" ry="46" fill={WHITE} stroke={EDGE} strokeWidth="2.5" transform="rotate(9 132 34)" />
            <ellipse cx="132" cy="38" rx="8.5" ry="32" fill={INNER} transform="rotate(9 132 38)" />
            {/* pita di telinga */}
            <g transform="translate(138 62) rotate(18)">
              <path d="M0 0 L-16 -10 Q-20 0 -16 10 Z M0 0 L16 -10 Q20 0 16 10 Z" fill="#DCC6F5" stroke="#B58BE0" strokeWidth="1.8" strokeLinejoin="round" />
              <circle r="4.5" fill="#B58BE0" />
            </g>
          </motion.g>

          <circle cx="100" cy="106" r="57" fill={WHITE} stroke={EDGE} strokeWidth="2.5" />
          <ellipse cx="82" cy="76" rx="14" ry="7" fill="#FFE3EF" opacity=".7" transform="rotate(-24 82 76)" />
          <Eyes lx={76} rx={124} y={101} mood={mood} delay={0.6} />
          <Blush lx={60} rx={140} y={119} mood={mood} />
          {/* hidung hati + kumis */}
          <path d="M100 114 C95 108 90 111 94 116 C96 118 100 120 100 120 C100 120 104 118 106 116 C110 111 105 108 100 114Z" fill="#F38FB9" />
          <path d="M100 120 V124" stroke="#594451" strokeWidth="2.5" strokeLinecap="round" />
          <Mouth cx={100} y={124} mood={mood} delay={0.15} />
          <g stroke="#E3B6CB" strokeWidth="2" strokeLinecap="round" opacity=".8">
            <path d="M52 118 L36 114 M52 124 L36 126" />
            <path d="M148 118 L164 114 M148 124 L164 126" />
          </g>
          {/* gigi kelinci saat tidak bernyanyi */}
          {mood === "idle" && <rect x="96" y="130" width="8" height="8" rx="2" fill="#fff" stroke="#594451" strokeWidth="1.6" />}
        </motion.g>
      </motion.g>
    </svg>
  );
}
