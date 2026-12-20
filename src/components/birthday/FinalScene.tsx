"use client";

import { motion } from "framer-motion";
import { useViewport } from "@/hooks/useViewport";
import { birthdayConfig } from "@/config/birthday";
import Confetti from "@/components/illustrations/Confetti";
import FloatingHearts from "@/components/illustrations/FloatingHearts";
import { SparkleField } from "@/components/illustrations/Decor";
import BirthdayButton from "@/components/ui/BirthdayButton";
import { fadeUp, SPRING_BOUNCY, stagger } from "@/lib/motion";

interface FinalSceneProps {
  onReplay: () => void;
}

/** Scene 5: pesan penutup, confetti jatuh, tombol replay. */
export default function FinalScene({ onReplay }: FinalSceneProps) {
  const { w, h } = useViewport();
  const short = h < 520 && w > h;
  const title = `HAPPY BIRTHDAY, ${birthdayConfig.name.toUpperCase()}!`;

  return (
    <motion.div
      className="absolute inset-0 z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 1 }}
    >
      <FloatingHearts count={18} seed={61} />
      <SparkleField count={26} seed={73} />
      <Confetti variant="fall" seed={19} />

      <motion.div
        className={`pointer-events-none absolute top-0 flex flex-col px-5 ${
          short ? "left-0 w-[52%] items-start pl-8 pt-[10svh] text-left" : "inset-x-0 items-center pt-[6svh] text-center"
        }`}
        variants={stagger(0.18, 0.2)}
        initial="hidden"
        animate="show"
      >
        <motion.h2
          variants={{
            hidden: { opacity: 0, scale: 0.6, y: 20 },
            show: { opacity: 1, scale: 1, y: 0, transition: SPRING_BOUNCY },
          }}
          className={`max-w-4xl font-display ${short ? "text-[1.7rem]" : "text-[clamp(1.7rem,6.4vw,3.6rem)]"} font-extrabold leading-[1.1] tracking-tight text-[#594451] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]`}
        >
          {title}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-3 max-w-xl text-[clamp(0.9rem,2.6vw,1.2rem)] font-medium leading-relaxed text-[#594451]/85"
        >
          {birthdayConfig.finalMessage}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-3 text-sm font-semibold tracking-wide text-[#C2477F]">
          {birthdayConfig.closingNote}
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-[3.5svh] flex justify-center"
        initial={{ opacity: 0, y: 24, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...SPRING_BOUNCY, delay: 1.6 }}
      >
        <BirthdayButton variant="soft" onClick={onReplay}>
          {birthdayConfig.labels.replay}
        </BirthdayButton>
      </motion.div>
    </motion.div>
  );
}
