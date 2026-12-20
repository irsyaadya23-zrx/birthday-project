"use client";

import { motion } from "framer-motion";
import { Blush, Eyes, Mouth, type Mood } from "./MascotParts";

const BODY = "#F8A8C8";
const BODY_DARK = "#E879A9";
const LIGHT = "#FFE3EF";

/** Pink Bear — kepala bergoyang, badan memantul, lengan melambai, mulut bernyanyi. */
export default function BearMascot({ mood = "idle", className }: { mood?: Mood; className?: string }) {
  const excited = mood !== "idle";
  const bounce = excited ? 0.7 : 1.6;
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label="Maskot beruang pink" style={{ overflow: "visible" }}>
      <ellipse cx="100" cy="238" rx="60" ry="9" fill="#E879A9" opacity=".2" />

      <motion.g
        animate={{ y: excited ? [0, -9, 0] : [0, -4, 0], scaleY: excited ? [1, 1.03, 0.97, 1] : 1 }}
        transition={{ duration: bounce, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* kaki */}
        <ellipse cx="70" cy="226" rx="22" ry="13" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
        <ellipse cx="130" cy="226" rx="22" ry="13" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
        <ellipse cx="70" cy="228" rx="9" ry="6" fill={LIGHT} />
        <ellipse cx="130" cy="228" rx="9" ry="6" fill={LIGHT} />

        {/* lengan belakang */}
        <motion.ellipse
          cx="46"
          cy="186"
          rx="13"
          ry="26"
          fill={BODY}
          stroke={BODY_DARK}
          strokeOpacity=".35"
          strokeWidth="2"
          animate={{ rotate: mood === "happy" ? [20, -60, 20] : excited ? [14, -14, 14] : [8, 0, 8] }}
          transition={{ duration: mood === "happy" ? 0.6 : 1.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: 0.5, originY: 0.1, rotate: 14 }}
        />
        <motion.ellipse
          cx="154"
          cy="186"
          rx="13"
          ry="26"
          fill={BODY}
          stroke={BODY_DARK}
          strokeOpacity=".35"
          strokeWidth="2"
          animate={{ rotate: mood === "happy" ? [-20, 60, -20] : excited ? [-14, 14, -14] : [-8, 0, -8] }}
          transition={{ duration: mood === "happy" ? 0.6 : 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
          style={{ originX: 0.5, originY: 0.1, rotate: -14 }}
        />

        {/* badan */}
        <ellipse cx="100" cy="190" rx="50" ry="48" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
        <ellipse cx="100" cy="198" rx="31" ry="32" fill={LIGHT} />
        {/* pita di leher */}
        <path d="M100 150 L80 140 Q76 152 90 156 Z M100 150 L120 140 Q124 152 110 156 Z" fill="#fff" stroke={BODY_DARK} strokeOpacity=".5" strokeWidth="1.5" />
        <circle cx="100" cy="150" r="5.5" fill={BODY_DARK} />

        {/* kepala */}
        <motion.g
          animate={{ rotate: excited ? [-7, 7, -7] : [-3, 3, -3], y: excited ? [0, 2, 0] : 0 }}
          transition={{ duration: excited ? 1.1 : 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: 0.5, originY: 0.95 }}
        >
          {/* telinga */}
          <circle cx="50" cy="62" r="23" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
          <circle cx="150" cy="62" r="23" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
          <circle cx="51" cy="64" r="12" fill={LIGHT} />
          <circle cx="149" cy="64" r="12" fill={LIGHT} />
          {/* kepala */}
          <circle cx="100" cy="102" r="60" fill={BODY} stroke={BODY_DARK} strokeOpacity=".35" strokeWidth="2" />
          <ellipse cx="82" cy="70" rx="14" ry="7" fill="#fff" opacity=".28" transform="rotate(-24 82 70)" />
          {/* topi pesta */}
          <g transform="translate(100 46) rotate(-10)">
            <path d="M-20 4 L0 -44 L20 4 Q0 12 -20 4Z" fill="#DCC6F5" stroke="#B58BE0" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-13 -12 L13 -12 M-17 -2 L17 -2" stroke="#fff" strokeWidth="4" opacity=".85" />
            <circle cy="-46" r="6" fill="#fff" stroke="#E879A9" strokeWidth="2" />
          </g>
          {/* wajah */}
          <ellipse cx="100" cy="122" rx="27" ry="21" fill={LIGHT} />
          <Eyes lx={74} rx={126} y={98} mood={mood} />
          <Blush lx={58} rx={142} y={116} mood={mood} />
          <ellipse cx="100" cy="109" rx="9" ry="6.5" fill="#8B4A68" />
          <ellipse cx="97" cy="107" rx="3" ry="1.8" fill="#fff" opacity=".6" />
          <path d="M100 115 V120" stroke="#594451" strokeWidth="2.5" strokeLinecap="round" />
          <Mouth cx={100} y={120} mood={mood} />
        </motion.g>
      </motion.g>
    </svg>
  );
}
