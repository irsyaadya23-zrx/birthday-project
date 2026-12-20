"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import { birthdayConfig } from "@/config/birthday";
import { SparkleField } from "@/components/illustrations/Decor";

interface CakeRevealSceneProps {
  /** Kue & kedua mascot sudah tampil penuh → mulai lagu. */
  onReady: () => void;
  onDone: () => void;
}

/** Overlay scene 3: kilatan cahaya, sparkle, dan caption sementara kamera zoom ke kue. */
export default function CakeRevealScene({ onReady, onDone }: CakeRevealSceneProps) {
  useEffect(() => {
    const t1 = window.setTimeout(onReady, 2400);
    const t2 = window.setTimeout(onDone, 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20" exit={{ opacity: 0 }}>
      {/* flash pink keemasan yang mereda → fokus ke kue */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 55% at 50% 55%, rgba(255,243,196,0.95), rgba(255,196,220,0.5) 55%, transparent 80%)" }}
        initial={{ opacity: 0.95 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
        <SparkleField count={20} seed={31} />
      </motion.div>
      <div className="absolute inset-x-0 top-[10%] flex justify-center px-4">
        <motion.p
          className="rounded-full bg-white/70 px-5 py-2 text-sm font-semibold text-[#C2477F] shadow-sm ring-1 ring-white backdrop-blur-sm sm:text-lg"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          Surprise! 🎂
        </motion.p>
      </div>
      <span className="sr-only">{birthdayConfig.labels.makeAWish}</span>
    </motion.div>
  );
}
