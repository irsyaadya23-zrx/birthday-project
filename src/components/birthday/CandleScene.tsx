"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { birthdayConfig } from "@/config/birthday";
import type { FlameState } from "@/components/illustrations/CandleFlame";
import Confetti from "@/components/illustrations/Confetti";
import BirthdayButton from "@/components/ui/BirthdayButton";
import { SPRING_BOUNCY } from "@/lib/motion";

interface CandleSceneProps {
  onFlameChange: (state: FlameState) => void;
  /** Lagu mulai di-fade saat lilin ditiup. */
  onBlow: () => void;
  onDone: () => void;
}

type Step = "ready" | "blowing" | "out";

const BLOW_MS = 1500;
const AFTER_OUT_MS = 4600;

/** Scene 4: tombol tiup lilin → api condong, mengecil, padam, asap, confetti. */
export default function CandleScene({ onFlameChange, onBlow, onDone }: CandleSceneProps) {
  const [step, setStep] = useState<Step>("ready");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(window.clearTimeout);
  }, []);

  const blow = () => {
    if (step !== "ready") return;
    setStep("blowing");
    onFlameChange("blowing");
    onBlow();
    timers.current.push(
      window.setTimeout(() => {
        setStep("out");
        onFlameChange("out");
      }, BLOW_MS),
      window.setTimeout(onDone, BLOW_MS + AFTER_OUT_MS),
    );
  };

  return (
    <motion.div className="pointer-events-none absolute inset-0 z-20" exit={{ opacity: 0, transition: { duration: 0.6 } }}>
      <AnimatePresence>
        {step === "ready" && (
          <motion.p
            key="wish"
            className="absolute inset-x-0 top-[10%] mx-auto w-fit rounded-full bg-white/70 px-5 py-2 text-sm font-semibold text-[#C2477F] shadow-sm ring-1 ring-white backdrop-blur-sm sm:text-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {birthdayConfig.labels.makeAWish}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-[3.5svh] flex justify-center">
        <AnimatePresence>
          {step !== "out" && (
            <motion.div
              key="blow-btn"
              className="pointer-events-auto"
              initial={{ opacity: 0, y: 30, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.6, transition: { duration: 0.5, ease: "easeIn" } }}
              transition={{ ...SPRING_BOUNCY, delay: 0.5 }}
            >
              <motion.div
                animate={
                  step === "ready"
                    ? { y: [0, -7, 0] }
                    : { scale: [1, 1.18, 0.9, 1], rotate: [0, -4, 4, 0], y: 0 }
                }
                transition={
                  step === "ready"
                    ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.6, ease: "easeOut" }
                }
              >
                <BirthdayButton onClick={blow} disabled={step !== "ready"}>
                  {birthdayConfig.labels.blowCandle}
                </BirthdayButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {step === "out" && <Confetti variant="burst" origin={{ x: 0.5, y: 0.34 }} seed={7} />}
    </motion.div>
  );
}
