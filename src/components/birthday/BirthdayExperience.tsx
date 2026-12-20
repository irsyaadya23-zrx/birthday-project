"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { birthdayConfig } from "@/config/birthday";
import { useBirthdaySong } from "@/hooks/useBirthdaySong";
import type { FlameState } from "@/components/illustrations/CandleFlame";
import FloatingHearts from "@/components/illustrations/FloatingHearts";
import { SparkleField } from "@/components/illustrations/Decor";
import type { Mood } from "@/components/illustrations/MascotParts";
import AudioController from "@/components/ui/AudioController";
import CakeRevealScene from "./CakeRevealScene";
import CakeStage from "./CakeStage";
import CandleScene from "./CandleScene";
import DeliveryScene from "./DeliveryScene";
import FinalScene from "./FinalScene";
import GreetingScene from "./GreetingScene";

export type SceneId = "greeting" | "delivery" | "cake" | "candle" | "final";

/**
 * Satu sumber kebenaran untuk perpindahan scene (tanpa navigasi halaman).
 * Scene 3-5 berbagi satu CakeStage persisten; masing-masing hanya overlay-nya.
 */
export default function BirthdayExperience() {
  const [scene, setScene] = useState<SceneId>("greeting");
  const [flame, setFlame] = useState<FlameState>("lit");
  const [runId, setRunId] = useState(0);
  const song = useBirthdaySong(birthdayConfig.songPath);

  const inCakeFlow = scene === "cake" || scene === "candle" || scene === "final";
  const singing = (scene === "cake" || scene === "candle") && flame !== "out" && (song.playing || song.failed);
  const mood: Mood = flame === "out" ? "happy" : singing ? "singing" : "idle";

  const goDelivery = useCallback(() => setScene("delivery"), []);
  const goCake = useCallback(() => setScene("cake"), []);
  const goCandle = useCallback(() => setScene("candle"), []);
  const goFinal = useCallback(() => setScene("final"), []);

  const replay = useCallback(() => {
    song.stop();
    setFlame("lit");
    setRunId((r) => r + 1);
    setScene("greeting");
  }, [song]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="absolute inset-0 overflow-hidden bg-[#FFF0F5]">
        <AnimatePresence>
          {scene === "greeting" && <GreetingScene key={`greeting-${runId}`} onPrime={song.prime} onOpen={goDelivery} />}

          {scene === "delivery" && <DeliveryScene key={`delivery-${runId}`} onDone={goCake} />}

          {inCakeFlow && (
            <motion.div
              key={`cake-flow-${runId}`}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 1 } }}
              transition={{ duration: 1.2 }}
            >
              <CakeBackdrop final={scene === "final"} />
              <CakeStage flame={flame} mood={mood} compact={scene === "final"} smoke={flame === "out"} />

              <AnimatePresence>
                {scene === "cake" && <CakeRevealScene key="reveal" onReady={song.play} onDone={goCandle} />}
                {scene === "candle" && (
                  <CandleScene key="candle" onFlameChange={setFlame} onBlow={() => song.fadeOut(2400)} onDone={goFinal} />
                )}
                {scene === "final" && <FinalScene key="final" onReplay={replay} />}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <AudioController song={song} visible={inCakeFlow} />
      </div>
    </MotionConfig>
  );
}

/** Latar scene kue: spotlight lembut yang bergeser ke ungu-pink di akhir. */
function CakeBackdrop({ final }: { final: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(90% 75% at 50% 62%, #FFF8FB 0%, #FFE0EE 48%, #F8BCD6 100%)" }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ background: "radial-gradient(100% 80% at 50% 70%, rgba(220,198,245,0.0) 0%, rgba(220,198,245,0.65) 100%)" }}
        initial={false}
        animate={{ opacity: final ? 1 : 0 }}
        transition={{ duration: 2 }}
      />
      {/* sinar lembut berputar pelan */}
      <div className="spin-slow absolute left-1/2 top-[58%] h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2 opacity-40"
        style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.7) 0deg 8deg, transparent 8deg 24deg)", maskImage: "radial-gradient(circle, black 0%, transparent 55%)", WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 55%)" }} />
      <SparkleField count={14} seed={47} />
      <FloatingHearts count={10} seed={33} />
    </div>
  );
}
