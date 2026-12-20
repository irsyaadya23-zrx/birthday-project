"use client";

import { motion } from "framer-motion";

export type Mood = "idle" | "singing" | "happy";

const DARK = "#594451";

/** Mata: berkedip saat normal, ^ ^ saat happy. */
export function Eyes({ lx, rx, y, mood, r = 7, delay = 0 }: {
  lx: number;
  rx: number;
  y: number;
  mood: Mood;
  r?: number;
  delay?: number;
}) {
  if (mood === "happy") {
    return (
      <g fill="none" stroke={DARK} strokeWidth="4.2" strokeLinecap="round">
        <motion.path d={`M${lx - 8} ${y + 3} Q${lx} ${y - 9} ${lx + 8} ${y + 3}`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} />
        <motion.path d={`M${rx - 8} ${y + 3} Q${rx} ${y - 9} ${rx + 8} ${y + 3}`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} />
      </g>
    );
  }
  return (
    <motion.g
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1], delay }}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      {[lx, rx].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y} r={r} fill={DARK} />
          <circle cx={cx + r * 0.3} cy={y - r * 0.35} r={r * 0.38} fill="#fff" />
          <circle cx={cx - r * 0.35} cy={y + r * 0.35} r={r * 0.17} fill="#fff" opacity=".8" />
        </g>
      ))}
    </motion.g>
  );
}

/** Mulut: senyum kecil, membuka-menutup saat bernyanyi, tawa lebar saat happy. */
export function Mouth({ cx, y, mood, delay = 0 }: { cx: number; y: number; mood: Mood; delay?: number }) {
  if (mood === "singing") {
    return (
      <g>
        <motion.ellipse
          cx={cx}
          cy={y + 5}
          rx={7.5}
          ry={7}
          fill="#8B3A5E"
          animate={{ scaleY: [0.25, 1, 0.5, 0.95, 0.3, 0.8, 0.2], scaleX: [1, 0.85, 1.1, 0.9, 1.05, 0.9, 1] }}
          transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.18, 0.33, 0.5, 0.68, 0.84, 1] }}
          style={{ originX: 0.5, originY: 0.2 }}
        />
        <motion.ellipse
          cx={cx}
          cy={y + 9}
          rx={4.2}
          ry={2.6}
          fill="#FF8DB5"
          animate={{ opacity: [0, 1, 0.4, 1, 0] }}
          transition={{ duration: 0.95, repeat: Infinity, delay }}
        />
      </g>
    );
  }
  if (mood === "happy") {
    return (
      <motion.g initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 12 }} style={{ originX: 0.5, originY: 0 }}>
        <path d={`M${cx - 14} ${y} Q${cx} ${y + 28} ${cx + 14} ${y} Z`} fill="#8B3A5E" stroke={DARK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d={`M${cx - 8} ${y + 11} Q${cx} ${y + 5} ${cx + 8} ${y + 11} Q${cx} ${y + 20} ${cx - 8} ${y + 11}Z`} fill="#FF8DB5" />
      </motion.g>
    );
  }
  return (
    <path d={`M${cx - 10} ${y + 3} Q${cx - 5} ${y + 10} ${cx} ${y + 4} Q${cx + 5} ${y + 10} ${cx + 10} ${y + 3}`} fill="none" stroke={DARK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  );
}

export function Blush({ lx, rx, y, mood }: { lx: number; rx: number; y: number; mood: Mood }) {
  return (
    <motion.g animate={{ opacity: mood === "happy" ? [0.8, 1, 0.8] : 0.7 }} transition={{ duration: 1.4, repeat: Infinity }}>
      <ellipse cx={lx} cy={y} rx="11" ry="7" fill="#FF8DB5" opacity=".6" />
      <ellipse cx={rx} cy={y} rx="11" ry="7" fill="#FF8DB5" opacity=".6" />
    </motion.g>
  );
}

/** Not musik kecil yang naik saat bernyanyi. */
export function MusicNotes({ side }: { side: "left" | "right" }) {
  const notes = [
    { c: "♪", x: 0, nx: side === "left" ? -26 : 26, d: "0s", dur: "2.4s", color: "#E879A9" },
    { c: "♫", x: 14, nx: side === "left" ? -10 : 40, d: "0.9s", dur: "2.8s", color: "#B58BE0" },
    { c: "♪", x: -10, nx: side === "left" ? -38 : 12, d: "1.7s", dur: "2.6s", color: "#F38FB9" },
  ];
  return (
    <div className="pointer-events-none absolute -top-2 left-1/2 h-0 w-0" aria-hidden>
      {notes.map((n, i) => (
        <span
          key={i}
          className="note absolute text-xl font-bold sm:text-2xl"
          style={{
            left: n.x,
            color: n.color,
            animationDelay: n.d,
            animationDuration: n.dur,
            ["--nx" as string]: `${n.nx}px`,
            ["--nr" as string]: `${side === "left" ? -20 : 20}deg`,
          }}
        >
          {n.c}
        </span>
      ))}
    </div>
  );
}
