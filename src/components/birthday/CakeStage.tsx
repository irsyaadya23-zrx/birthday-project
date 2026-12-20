"use client";

import { motion } from "framer-motion";
import { useViewport } from "@/hooks/useViewport";
import type { FlameState } from "@/components/illustrations/CandleFlame";
import BirthdayCake, { CAKE_VIEW, WICK } from "@/components/illustrations/BirthdayCake";
import BearMascot from "@/components/illustrations/BearMascot";
import BunnyMascot from "@/components/illustrations/BunnyMascot";
import { MusicNotes, type Mood } from "@/components/illustrations/MascotParts";
import SmokeEffect from "@/components/illustrations/SmokeEffect";
import { SPRING_GENTLE } from "@/lib/motion";

interface CakeStageProps {
  flame: FlameState;
  mood: Mood;
  /** Kompak (lebih kecil) di scene akhir agar ada ruang untuk teks. */
  compact: boolean;
  /** Kapan asap muncul. */
  smoke: boolean;
}

/** Ukuran kue (px) menyesuaikan viewport. */
export function cakeWidth(w: number, h: number): number {
  return w < 640 ? Math.min(w * 0.52, h * 0.4, 440) : Math.min(w * 0.46, h * 0.52, 560);
}

/**
 * Komposisi utama: Bear | Kue | Bunny. Satu komponen persisten untuk scene 3-5
 * sehingga kue tidak "melompat" antar scene.
 */
export default function CakeStage({ flame, mood, compact, smoke }: CakeStageProps) {
  const { w, h } = useViewport();
  const cw = cakeWidth(w, h);
  const ch = (cw * CAKE_VIEW.h) / CAKE_VIEW.w;
  const small = w < 640;
  const short = h < 520 && w > h; // landscape pendek: teks di kiri, kue di kanan
  const overlap = small ? -cw * 0.03 : -cw * 0.09;
  // mascot dibatasi agar ketiga objek selalu muat di lebar layar
  const mw = Math.min(cw * (small ? 0.5 : 0.58), (w * 0.97 - cw - 2 * overlap) / 2);
  const mh = (mw * 250) / 200;

  return (
    <motion.div
      className="absolute inset-x-0 z-10 flex justify-center"
      style={{ bottom: h * (small ? 0.15 : 0.13), transformOrigin: "50% 100%" }}
      initial={{ opacity: 0, scale: 0.45, y: 40 }}
      animate={{
        opacity: 1,
        scale: compact ? (short ? 0.62 : small ? 0.92 : 0.74) : 1,
        x: compact && short ? w * 0.24 : 0,
        y: 0,
      }}
      transition={{ ...SPRING_GENTLE, opacity: { duration: 0.9 } }}
    >
      {/* lantai bercahaya */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-white/70 blur-xl"
        style={{ bottom: -8, width: cw * 1.6, height: cw * 0.16 }}
      />

      <div className="relative flex items-end justify-center" style={{ height: ch }}>
        {/* Bear — kiri */}
        <motion.div
          className="relative shrink-0"
          style={{ width: mw, height: mh, marginRight: overlap, marginBottom: ch * 0.005 }}
          initial={{ x: -mw * 1.4, opacity: 0, rotate: -12 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.7 }}
        >
          {mood === "singing" && <MusicNotes side="left" />}
          <BearMascot mood={mood} className="h-full w-full" />
        </motion.div>

        {/* Kue — tengah */}
        <div className="relative shrink-0" style={{ width: cw, height: ch }}>
          <BirthdayCake flame={flame} animateIn className="h-full w-full" />
          {/* asap berpusat di ujung sumbu */}
          <div
            className="absolute"
            style={{ left: `${(WICK.x / CAKE_VIEW.w) * 100}%`, top: `${(WICK.y / CAKE_VIEW.h) * 100}%` }}
          >
            {smoke && <SmokeEffect unit={cw} />}
          </div>
        </div>

        {/* Bunny — kanan */}
        <motion.div
          className="relative shrink-0"
          style={{ width: mw, height: mh, marginLeft: overlap, marginBottom: ch * 0.005 }}
          initial={{ x: mw * 1.4, opacity: 0, rotate: 12 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.85 }}
        >
          {mood === "singing" && <MusicNotes side="right" />}
          <BunnyMascot mood={mood} className="h-full w-full" />
        </motion.div>
      </div>
    </motion.div>
  );
}
