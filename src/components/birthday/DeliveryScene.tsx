"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useState } from "react";
import { birthdayConfig } from "@/config/birthday";
import { useViewport } from "@/hooks/useViewport";
import { clamp, SPRING_BOUNCY } from "@/lib/motion";
import CityBackground, { CityForeground } from "@/components/illustrations/CityBackground";
import DeliveryTruck, { type TruckPhase } from "@/components/illustrations/DeliveryTruck";
import FloatingHearts from "@/components/illustrations/FloatingHearts";

interface DeliverySceneProps {
  /** Dipanggil saat container sudah terbuka penuh dan kue terlihat. */
  onDone: () => void;
}

const TRAVEL = 3400; // jarak "kamera" total (px) untuk parallax
const TRUCK_RATIO = 740 / 340;

export default function DeliveryScene({ onDone }: DeliverySceneProps) {
  const { w, h } = useViewport();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<TruckPhase>("driving");

  const truckW = Math.min(w * 0.95, h * 1.15, 900);
  const portrait = h > w * 1.1;
  // skala kota mengikuti ukuran truk agar proporsi gedung tetap harmonis di semua layar
  const scale = clamp(truckW / 760, 0.5, 1.3);
  const roadH = portrait ? h * 0.38 : Math.max(120, h * 0.21);
  const asphaltH = roadH * 0.66;
  const truckH = truckW / TRUCK_RATIO;
  const startDist = w / 2 + truckW / 2 + 60;

  // p: progres perjalanan 0 → 1 (decelerasi alami). Semua gerak diturunkan dari p.
  const p = useMotionValue(0);
  const pVel = useVelocity(p);
  const offset = useTransform(p, (v) => v * TRAVEL);
  const truckX = useTransform(p, (v) => (v - 1) * startDist);
  const wheelRotate = useTransform(p, (v) => v * 4400);
  const suspensionY = useTransform([p, pVel], ([pp, vv]: number[]) => {
    const amp = Math.min(1, Math.abs(vv) * 2.6);
    return Math.sin(pp * 260) * amp * 2.6 + Math.sin(pp * 610) * amp * 1;
  });

  useEffect(() => {
    const k = reduce ? 0.35 : 1;
    const drive = 7400 * k;
    const startDelay = 900 * k;
    const controls = animate(p, 1, { duration: drive / 1000, delay: startDelay / 1000, ease: [0.2, 0.55, 0.25, 1] });

    const t0 = startDelay + drive;
    const steps: [number, TruckPhase | "done"][] = [
      [t0 + 150, "arrived"],
      [t0 + 2800 * k, "bounce"],
      [t0 + 3900 * k, "opening"],
      [t0 + 6000 * k, "revealed"],
      [t0 + 7800 * k, "done"],
    ];
    const timers = steps.map(([at, next]) =>
      window.setTimeout(() => (next === "done" ? onDone() : setPhase(next)), at),
    );
    return () => {
      controls.stop();
      timers.forEach(window.clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const arrived = phase !== "driving";
  // titik container (≈ 15% di kiri pusat truk) → pusat "zoom kamera" saat keluar
  const originX = 50 - ((0.16 * truckW) / w) * 100;

  return (
    <motion.section
      className="absolute inset-0 overflow-hidden"
      style={{ transformOrigin: `${originX}% 66%` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 2.6, transition: { duration: 1.5, ease: [0.5, 0, 0.75, 0.4] } }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      <CityBackground offset={offset} scale={scale} width={w} roadHeight={roadH} />
      <FloatingHearts count={7} seed={90} className="opacity-60" />

      {/* narasi atas */}
      <div className="pointer-events-none absolute inset-x-0 top-[9%] z-30 flex justify-center px-4">
        <AnimatePresence mode="wait">
          {!arrived ? (
            <motion.div
              key="otw"
              className="rounded-full bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#C2477F] shadow-[0_8px_24px_-10px_rgba(232,121,169,0.6)] ring-1 ring-white backdrop-blur-sm sm:text-base"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14, transition: { duration: 0.4 } }}
              transition={{ delay: 1.3, duration: 0.7 }}
            >
              {birthdayConfig.labels.onTheWay}
            </motion.div>
          ) : (
            <motion.div
              key="arrived"
              className="flex items-center gap-2 rounded-full bg-linear-to-r from-[#FFE3EF] to-white px-6 py-3 text-base font-bold text-[#C2477F] shadow-[0_14px_34px_-10px_rgba(232,121,169,0.75)] ring-2 ring-[#F8A8C8] sm:px-8 sm:py-3.5 sm:text-xl"
              initial={{ opacity: 0, y: 34, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9, transition: { duration: 0.5 } }}
              transition={SPRING_BOUNCY}
            >
              Tiba di {birthdayConfig.address}
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              >
                
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* truk */}
      <div className="pointer-events-none absolute inset-x-0 z-10 flex justify-center" style={{ bottom: asphaltH * 0.3 - 0.03 * truckH }}>
        <motion.div style={{ x: truckX, width: truckW, height: truckH }}>
          <motion.div
            className="h-full w-full"
            animate={
              phase === "bounce"
                ? { y: [0, -truckH * 0.045, 0, -truckH * 0.018, 0], rotate: [0, -0.7, 0.4, 0, 0] }
                : { y: 0, rotate: 0 }
            }
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <DeliveryTruck
              phase={phase}
              message={birthdayConfig.containerMessage}
              wheelRotate={wheelRotate}
              suspensionY={suspensionY}
              className="h-full w-full"
            />
          </motion.div>
        </motion.div>
      </div>

      <CityForeground offset={offset} scale={scale} width={w} />

      {/* kilatan cahaya saat container terbuka */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30"
        style={{
          background: `radial-gradient(40% 36% at ${originX}% 62%, rgba(255,240,190,0.85), rgba(255,196,220,0.35) 55%, transparent 80%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "opening" ? [0, 0.7, 0.3] : phase === "revealed" ? 0.55 : 0 }}
        transition={{ duration: 1.8 }}
      />
    </motion.section>
  );
}
