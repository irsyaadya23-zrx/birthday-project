"use client";

import { motion, type Variants } from "framer-motion";
import type { CSSProperties } from "react";
import CandleFlame, { FlameDefs, type FlameState } from "./CandleFlame";
import { HEART_D, seeded } from "@/lib/motion";

export const CAKE_VIEW = { w: 400, h: 480 } as const;
/** Posisi sumbu lilin dalam viewBox kue. */
export const WICK = { x: 200, y: 74 } as const;

interface BirthdayCakeProps {
  flame?: FlameState;
  /** Tiap tingkat muncul satu-satu dengan spring. */
  animateIn?: boolean;
  className?: string;
  style?: CSSProperties;
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
}

const tierV: Variants = {
  hidden: { opacity: 0, y: 46, scaleY: 0.7 },
  show: { opacity: 1, y: 0, scaleY: 1, transition: { type: "spring", stiffness: 150, damping: 12 } },
};

const dropV: Variants = {
  hidden: { opacity: 0, scale: 0, y: -16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 11 } },
};

/** Cipratan frosting dengan tetesan membulat di tepi bawah. */
function frosting(x: number, w: number, y: number, drops: number): string {
  const sw = w / drops;
  let d = `M${x} ${y - 4} Q${x} ${y - 18} ${x + 18} ${y - 18} H${x + w - 18} Q${x + w} ${y - 18} ${x + w} ${y - 4} V${y + 8}`;
  for (let i = 0; i < drops; i++) {
    const x1 = x + w - sw * i;
    const x0 = x1 - sw;
    const len = i % 2 === 0 ? 14 : 30;
    d += ` C${x1} ${y + 8 + len * 1.35} ${x0} ${y + 8 + len * 1.35} ${x0} ${y + 8}`;
  }
  return d + " Z";
}

function Strawberry({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 18 C-18 8 -17 -9 -6 -10 Q0 -7 6 -10 C17 -9 18 8 0 18Z" fill="#FF6B9A" stroke="#E04C80" strokeWidth="1.5" />
      {[[-6, 0], [5, -1], [0, 7], [-9, 8], [8, 8], [0, -2]].map(([a, b], i) => (
        <ellipse key={i} cx={a} cy={b} rx="1.1" ry="1.7" fill="#FFE9A8" />
      ))}
      <path d="M-9 -10 L-3 -15 L0 -10 L4 -15 L9 -10 L0 -7Z" fill="#7BCB8E" stroke="#4FAE6A" strokeWidth="1" strokeLinejoin="round" />
      <ellipse cx="-7" cy="-3" rx="2.5" ry="4" fill="#fff" opacity=".4" transform="rotate(20 -7 -3)" />
    </g>
  );
}

function Cherry({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-2 -16 6 -26 16 -30" fill="none" stroke="#6BB77B" strokeWidth="2.4" strokeLinecap="round" />
      <circle r="11" fill="#E8366D" />
      <circle cx="-3.5" cy="-3.5" r="3.4" fill="#fff" opacity=".55" />
      <path d="M0 -11 Q5 -9 6 -4" fill="none" stroke="#B91E4F" strokeWidth="1.2" opacity=".5" />
    </g>
  );
}

function Pearls({ x0, x1, y, gap = 20 }: { x0: number; x1: number; y: number; gap?: number }) {
  const n = Math.floor((x1 - x0) / gap);
  return (
    <>
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={i} transform={`translate(${x0 + i * gap} ${y})`}>
          <circle r="6" fill="#fff" />
          <circle cx="-1.6" cy="-1.8" r="1.8" fill="#FFE3EF" />
        </g>
      ))}
    </>
  );
}

function Sprinkles({ x, y, w, h, seed }: { x: number; y: number; w: number; h: number; seed: number }) {
  const rand = seeded(seed);
  const colors = ["#FFFFFF", "#DCC6F5", "#FFE08A", "#9ADBF5", "#FF8DB5", "#B6EBC5"];
  return (
    <>
      {Array.from({ length: Math.round((w * h) / 520) }, (_, i) => (
        <rect
          key={i}
          x={x + 8 + rand() * (w - 16)}
          y={y + rand() * h}
          width="9"
          height="3.4"
          rx="1.7"
          fill={colors[Math.floor(rand() * colors.length)]}
          transform={`rotate(${Math.round(rand() * 180)} ${x + w / 2} ${y + h / 2})`}
          opacity=".95"
        />
      ))}
    </>
  );
}

function Heart({ x, y, s, fill = "#fff", opacity = 0.9 }: { x: number; y: number; s: number; fill?: string; opacity?: number }) {
  return <path d={HEART_D} transform={`translate(${x - 12 * s} ${y - 12 * s}) scale(${s})`} fill={fill} opacity={opacity} />;
}

/**
 * Kue 3 tingkat (SVG per-bagian agar bisa dianimasikan).
 * Dipakai juga sebagai nested <svg> di dalam container truk.
 */
export default function BirthdayCake({
  flame = "lit",
  animateIn = false,
  className,
  style,
  x,
  y,
  width,
  height,
}: BirthdayCakeProps) {
  const idle = (delay: number) => ({
    animate: { scaleY: [1, 1.018, 1], scaleX: [1, 0.994, 1] },
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const, delay },
  });
  const origin = { originX: 0.5, originY: 1 } as const;

  return (
    <svg
      viewBox={`0 0 ${CAKE_VIEW.w} ${CAKE_VIEW.h}`}
      className={className}
      style={{ overflow: "visible", ...style }}
      x={x}
      y={y}
      width={width}
      height={height}
      role="img"
      aria-label="Kue ulang tahun tiga tingkat"
    >
      <defs>
        <FlameDefs />
        <linearGradient id="cakeBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC9DE" />
          <stop offset="1" stopColor="#F59AC0" />
        </linearGradient>
        <linearGradient id="cakeMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3F8" />
          <stop offset="1" stopColor="#FFD3E5" />
        </linearGradient>
        <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9D8FA" />
          <stop offset="1" stopColor="#CFB2F0" />
        </linearGradient>
        <linearGradient id="cakePlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFE0EE" />
        </linearGradient>
      </defs>

      <motion.g initial={animateIn ? "hidden" : false} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.28 } } }}>
        {/* stand & piring */}
        <motion.g variants={tierV} style={origin}>
          <ellipse cx="200" cy="466" rx="92" ry="10" fill="#E879A9" opacity=".22" />
          <path d="M176 446 L170 468 Q200 478 230 468 L224 446Z" fill="#FFD6E7" />
          <ellipse cx="200" cy="446" rx="182" ry="30" fill="#F4BDD5" />
          <ellipse cx="200" cy="440" rx="182" ry="30" fill="url(#cakePlate)" stroke="#FFC4DC" strokeWidth="2" />
          <ellipse cx="200" cy="440" rx="150" ry="22" fill="none" stroke="#FFC4DC" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />
        </motion.g>

        {/* tingkat bawah */}
        <motion.g variants={tierV} style={origin}>
          <motion.g {...idle(0)} style={origin}>
            <rect x="44" y="322" width="312" height="116" rx="28" fill="url(#cakeBottom)" />
            <rect x="44" y="404" width="312" height="34" rx="17" fill="#E879A9" opacity=".18" />
            <Sprinkles x={54} y={350} w={292} h={44} seed={5} />
            <Pearls x0={64} x1={336} y={424} gap={21} />
            {[90, 150, 250, 310].map((hx, i) => (
              <Heart key={i} x={hx} y={382} s={0.7} opacity={0.85} />
            ))}
            <path d={frosting(44, 312, 330, 8)} fill="#fff" />
            <path d={frosting(44, 312, 330, 8)} fill="none" stroke="#FFD6E7" strokeWidth="2" />
          </motion.g>
        </motion.g>

        {/* tingkat tengah */}
        <motion.g variants={tierV} style={origin}>
          <motion.g {...idle(0.3)} style={origin}>
            <rect x="84" y="228" width="232" height="104" rx="26" fill="url(#cakeMid)" stroke="#FFD0E3" strokeWidth="2" />
            <rect x="84" y="298" width="232" height="34" rx="17" fill="#E879A9" opacity=".14" />
            {[112, 142, 172, 202, 232, 262, 292].map((sx, i) => (
              <path key={i} d={`M${sx} 270 q6 -9 12 0`} fill="none" stroke="#F8A8C8" strokeWidth="3.5" strokeLinecap="round" />
            ))}
            {[112, 142, 172, 202, 232, 262, 292].map((sx, i) => (
              <circle key={i} cx={sx + 6} cy={292 + (i % 2) * 6} r="3.4" fill="#F8A8C8" />
            ))}
            <Pearls x0={104} x1={296} y={322} gap={24} />
            <path d={frosting(84, 232, 236, 6)} fill="#F8A8C8" />
            <path d={frosting(84, 232, 236, 6)} fill="none" stroke="#E879A9" strokeOpacity=".5" strokeWidth="2" />
            <path d="M92 222 Q92 216 100 216 H300 Q308 216 308 222 V228 H92 Z" fill="#F8A8C8" opacity="0" />
          </motion.g>
        </motion.g>

        {/* tingkat atas */}
        <motion.g variants={tierV} style={origin}>
          <motion.g {...idle(0.6)} style={origin}>
            <rect x="122" y="144" width="156" height="94" rx="24" fill="url(#cakeTop)" />
            <rect x="122" y="208" width="156" height="30" rx="15" fill="#B58BE0" opacity=".2" />
            <Sprinkles x={132} y={176} w={136} h={44} seed={17} />
            <Heart x={200} y={206} s={0.9} fill="#fff" />
            <Pearls x0={140} x1={260} y={230} gap={20} />
            <path d={frosting(122, 156, 150, 5)} fill="#fff" />
            <path d={frosting(122, 156, 150, 5)} fill="none" stroke="#E9D8FA" strokeWidth="2" />
          </motion.g>
        </motion.g>

        {/* hiasan buah */}
        <motion.g variants={dropV}>
          <Strawberry x={62} y={316} s={1.15} />
          <Strawberry x={338} y={316} s={1.15} />
          <Cherry x={118} y={322} s={0.8} />
          <Cherry x={282} y={322} s={0.8} />
          <Strawberry x={104} y={226} s={1} />
          <Strawberry x={296} y={226} s={1} />
          <Cherry x={150} y={228} s={0.7} />
          <Cherry x={250} y={228} s={0.7} />
          <Strawberry x={150} y={138} s={0.9} />
          <Cherry x={252} y={142} s={0.85} />
        </motion.g>

        {/* lilin */}
        <motion.g variants={dropV}>
          <rect x="192" y="82" width="16" height="64" rx="6" fill="#FFFFFF" stroke="#F8A8C8" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M192 ${92 + i * 12} l16 -8`} stroke="#F38FB9" strokeWidth="5" opacity=".85" />
          ))}
          <rect x="192" y="82" width="16" height="64" rx="6" fill="none" stroke="#F8A8C8" strokeWidth="1.5" />
          <ellipse cx="200" cy="82" rx="8" ry="2.6" fill="#FFE3EF" />
          <path d={`M200 82 L200 ${WICK.y + 2}`} stroke="#594451" strokeWidth="2.2" strokeLinecap="round" />
        </motion.g>

        <CandleFlame x={WICK.x} y={WICK.y} state={flame} />

        {/* hembusan angin */}
        {flame === "blowing" && <WindStreaks />}
      </motion.g>
    </svg>
  );
}

function WindStreaks() {
  const streaks = [
    { y: 44, d: "M-120 0 C-80 -8 -40 8 0 0 S 60 -6 84 2", delay: 0 },
    { y: 62, d: "M-150 0 C-100 8 -50 -8 0 2 S 80 6 108 -2", delay: 0.12 },
    { y: 82, d: "M-110 0 C-70 -6 -30 6 8 0 S 50 -4 70 2", delay: 0.24 },
  ];
  return (
    <g>
      {streaks.map((s, i) => (
        <motion.path
          key={i}
          d={s.d}
          transform={`translate(${WICK.x - 60} ${s.y})`}
          fill="none"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0, x: -30 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0], x: [-30, 20, 70] }}
          transition={{ duration: 1.1, delay: s.delay, ease: "easeOut", times: [0, 0.5, 1] }}
        />
      ))}
    </g>
  );
}
