"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { HEART_D, seeded } from "@/lib/motion";

interface ConfettiProps {
  /** burst: meledak dari satu titik lalu jatuh. fall: hujan lembut terus-menerus. */
  variant: "burst" | "fall";
  count?: number;
  /** Titik asal burst (0-1 dari viewport). */
  origin?: { x: number; y: number };
  seed?: number;
}

const COLORS = ["#F8A8C8", "#E879A9", "#FFD6E7", "#DCC6F5", "#FFFFFF", "#FFE08A", "#B9E4FF"];

type Shape = "rect" | "circle" | "heart" | "strip";

/** Confetti + partikel hati. Posisi acak bersifat deterministik. */
export default function Confetti({ variant, count, origin = { x: 0.5, y: 0.4 }, seed = 11 }: ConfettiProps) {
  const total = count ?? (variant === "burst" ? 70 : 38);
  const pieces = useMemo(() => {
    const rand = seeded(seed);
    const shapes: Shape[] = ["rect", "circle", "heart", "strip", "heart"];
    return Array.from({ length: total }, (_, i) => ({
      key: i,
      color: COLORS[Math.floor(rand() * COLORS.length)],
      shape: shapes[Math.floor(rand() * shapes.length)],
      size: 7 + rand() * 9,
      angle: rand() * Math.PI * 2,
      power: 140 + rand() * 330,
      spin: (rand() - 0.5) * 900,
      delay: variant === "burst" ? rand() * 0.18 : rand() * 9,
      duration: variant === "burst" ? 2.6 + rand() * 1.1 : 7 + rand() * 5,
      left: rand() * 100,
      sway: 20 + rand() * 50,
    }));
  }, [total, seed, variant]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {pieces.map((p) => {
        const piece = <PieceShape shape={p.shape} color={p.color} size={p.size} />;
        if (variant === "burst") {
          const dx = Math.cos(p.angle) * p.power;
          const up = -Math.abs(Math.sin(p.angle)) * p.power - 60;
          return (
            <motion.div
              key={p.key}
              className="absolute"
              style={{ left: `${origin.x * 100}%`, top: `${origin.y * 100}%` }}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.4 }}
              animate={{
                x: [0, dx * 0.7, dx],
                y: [0, up, up + 520],
                opacity: [0, 1, 1, 0],
                rotate: p.spin,
                scale: [0.4, 1, 0.9],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeOut",
                times: [0, 0.38, 1],
              }}
            >
              {piece}
            </motion.div>
          );
        }
        return (
          <motion.div
            key={p.key}
            className="absolute top-0"
            style={{ left: `${p.left}%` }}
            initial={{ y: "-8vh", opacity: 0 }}
            animate={{
              y: "108vh",
              x: [0, p.sway, -p.sway, 0],
              rotate: p.spin,
              opacity: [0, 1, 1, 0.9],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
              opacity: { duration: p.duration, delay: p.delay, repeat: Infinity, times: [0, 0.05, 0.9, 1] },
              x: { duration: 4 + p.sway / 12, repeat: Infinity, ease: "easeInOut", delay: p.delay },
            }}
          >
            {piece}
          </motion.div>
        );
      })}
    </div>
  );
}

function PieceShape({ shape, color, size }: { shape: Shape; color: string; size: number }) {
  if (shape === "heart") {
    return (
      <svg width={size * 1.7} height={size * 1.7} viewBox="0 0 24 24">
        <path d={HEART_D} fill={color} />
      </svg>
    );
  }
  const style = {
    width: shape === "strip" ? size * 0.5 : size,
    height: shape === "strip" ? size * 1.8 : size,
    background: color,
    borderRadius: shape === "circle" ? "50%" : 2,
  };
  return <span className="block" style={style} />;
}
