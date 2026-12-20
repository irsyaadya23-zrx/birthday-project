"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { seeded } from "@/lib/motion";

interface SmokeEffectProps {
  /** Lebar kue dalam px — semua ukuran asap relatif terhadap ini. */
  unit: number;
}

/**
 * Asap + percikan bara dari sumbu lilin. Titik (0,0) = ujung sumbu,
 * jadi letakkan di dalam wrapper `absolute` yang berpusat di sumbu.
 * Setiap kepulan memadukan opacity, translate, scale, rotate, blur & drift angin.
 */
export default function SmokeEffect({ unit }: SmokeEffectProps) {
  const puffs = useMemo(() => {
    const rand = seeded(42);
    return Array.from({ length: 9 }, (_, i) => ({
      key: i,
      delay: i * 0.34 + rand() * 0.15,
      size: 0.05 + rand() * 0.045,
      wobble: (rand() - 0.5) * 0.05,
      wind: 0.05 + rand() * 0.1,
      rot: 20 + rand() * 50,
      duration: 3.8 + rand() * 1.2,
    }));
  }, []);

  const embers = useMemo(() => {
    const rand = seeded(9);
    return Array.from({ length: 9 }, (_, i) => ({
      key: i,
      dx: (0.04 + rand() * 0.16) * (rand() > 0.25 ? 1 : -0.5),
      dy: -(0.06 + rand() * 0.18),
      size: 2 + rand() * 3,
      delay: rand() * 0.5,
    }));
  }, []);

  return (
    <div className="pointer-events-none absolute left-0 top-0 h-0 w-0" aria-hidden>
      {/* bara pada sumbu */}
      <motion.span
        className="absolute rounded-full bg-[#FF7A59]"
        style={{ width: 6, height: 6, left: -3, top: -3, boxShadow: "0 0 10px 3px rgba(255,122,89,.8)" }}
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: [1, 0.9, 0], scale: [1, 1.2, 0.4] }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />

      {/* kepulan asap */}
      {puffs.map((p) => {
        const s = unit * p.size;
        return (
          <motion.span
            key={p.key}
            className="absolute rounded-full"
            style={{
              width: s,
              height: s,
              left: -s / 2,
              top: -s / 2,
              background:
                "radial-gradient(circle at 40% 40%, rgba(255,255,255,.95) 0%, rgba(190,168,208,.92) 38%, rgba(140,112,165,.5) 62%, rgba(150,125,170,0) 72%)",
            }}
            initial={{ opacity: 0, scale: 0.25, x: 0, y: 0, rotate: 0, filter: "blur(1px)" }}
            animate={{
              opacity: [0, 1, 0.7, 0],
              y: [0, -unit * 0.14, -unit * 0.3, -unit * 0.5],
              x: [0, unit * p.wobble, unit * (p.wind * 0.5 - p.wobble), unit * (p.wind + 0.06)],
              scale: [0.25, 0.9, 1.7, 2.8],
              rotate: [0, p.rot * 0.4, -p.rot * 0.3, p.rot],
              filter: ["blur(1px)", "blur(3px)", "blur(7px)", "blur(13px)"],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "easeOut",
              times: [0, 0.18, 0.55, 1],
            }}
          />
        );
      })}

      {/* satu helai asap tipis melengkung */}
      <motion.svg
        viewBox="0 0 40 160"
        className="absolute"
        style={{ width: unit * 0.1, height: unit * 0.4, left: -unit * 0.05, top: -unit * 0.4, overflow: "visible" }}
      >
        <motion.path
          d="M20 160 C 6 130, 34 112, 20 86 S 4 44, 24 0"
          fill="none"
          stroke="rgba(140,112,165,.8)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0, x: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.8, 0], x: [0, 4, 18] }}
          transition={{ duration: 3.4, ease: "easeOut", times: [0, 0.55, 1] }}
        />
      </motion.svg>

      {/* percikan kecil yang menghilang */}
      {embers.map((e) => (
        <motion.span
          key={`e${e.key}`}
          className="absolute rounded-full bg-[#FFB347]"
          style={{ width: e.size, height: e.size, left: -e.size / 2, top: -e.size / 2 }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
          animate={{ opacity: [0, 1, 0], x: unit * e.dx, y: unit * e.dy, scale: [1, 0.8, 0] }}
          transition={{ duration: 1.5, delay: e.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
