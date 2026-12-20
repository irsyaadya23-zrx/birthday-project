"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { birthdayConfig } from "@/config/birthday";
import { EASE_OUT, fadeUp, popWord, stagger } from "@/lib/motion";
import BirthdayButton from "@/components/ui/BirthdayButton";
import FloatingHearts from "@/components/illustrations/FloatingHearts";
import { Balloon, Bunting, Ribbon, SparkleField } from "@/components/illustrations/Decor";

interface GreetingSceneProps {
  /** Dipanggil sinkron saat klik (untuk membuka kunci audio). */
  onPrime: () => void;
  /** Dipanggil setelah animasi keluar selesai. */
  onOpen: () => void;
}

const LEAVE_MS = 1100;

export default function GreetingScene({ onPrime, onOpen }: GreetingSceneProps) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const handleOpen = () => {
    if (leaving) return;
    onPrime();
    setLeaving(true);
    timer.current = window.setTimeout(onOpen, LEAVE_MS);
  };

  const words = ["Happy", "Birthday,", `${birthdayConfig.name}!`];

  return (
    <motion.section
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 90% at 50% 0%, #FFF8FB 0%, #FFE3EF 45%, #F8C8DE 80%, #E9D3F7 100%)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: "easeInOut", delay: 0.15 } }}
      transition={{ duration: 0.9 }}
    >
      {/* dekorasi latar */}
      <motion.div
        className="absolute inset-0"
        animate={leaving ? { y: "-6%", scale: 1.08, opacity: 0.4 } : { y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: LEAVE_MS / 1000, ease: "easeInOut" }}
      >
        <div className="absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />
        <SparkleField count={22} seed={5} />
        <FloatingHearts count={16} seed={21} />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-[16vmin] min-h-16"
        initial={{ y: -80, opacity: 0 }}
        animate={leaving ? { y: -90, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: leaving ? 0 : 0.2 }}
      >
        <Bunting className="h-full w-full" />
      </motion.div>

      {/* balon kiri & kanan */}
      <Balloons leaving={leaving} />

      <Ribbon className="pointer-events-none absolute -bottom-2 left-0 w-[22vmin] min-w-24 rotate-180 opacity-80" flip />
      <Ribbon className="pointer-events-none absolute -bottom-2 right-0 w-[22vmin] min-w-24 -scale-100 opacity-80" />

      {/* konten utama */}
      <motion.div
        className="relative z-10 flex max-w-5xl flex-col items-center px-6 text-center"
        animate={leaving ? { opacity: 0, y: -40, scale: 0.94 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >

        <motion.h1
          className="font-display text-[clamp(2.4rem,9vw,5.4rem)] font-extrabold leading-[1.08] tracking-tight text-[#594451]"
          variants={stagger(0.2, 0.7)}
          initial="hidden"
          animate="show"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={popWord}
              className={`mr-[0.25em] inline-block last:mr-0 ${
                i === 2
                  ? "bg-linear-to-r from-[#F38FB9] via-[#E879A9] to-[#B58BE0] bg-clip-text text-transparent"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl text-[clamp(0.95rem,2.6vw,1.2rem)] font-medium leading-relaxed text-[#594451]/85"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.7 }}
        >
          {birthdayConfig.greeting}
        </motion.p>

        <div className="mt-9 h-16">
          <AnimatePresence>
            {!leaving && (
              <motion.div
                key="open-btn"
                initial={{ opacity: 0, y: 24, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.6, transition: { duration: 0.45, ease: "easeIn" } }}
                transition={{ delay: 2.3, type: "spring", stiffness: 180, damping: 14 }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 3.2 }}
                >
                  <BirthdayButton onClick={handleOpen}>{birthdayConfig.labels.openGift}</BirthdayButton>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
}

function Balloons({ leaving }: { leaving: boolean }) {
  const items = [
    { side: "left-[2%]", color: "#F8A8C8", shade: "#E879A9", w: "clamp(54px,11vmin,110px)", top: "18%", dur: "6s", r: "4deg", delay: 0 },
    { side: "left-[9%]", color: "#DCC6F5", shade: "#B58BE0", w: "clamp(44px,9vmin,90px)", top: "34%", dur: "7.5s", r: "-5deg", delay: 0.15 },
    { side: "right-[3%]", color: "#FFD6E7", shade: "#F38FB9", w: "clamp(54px,11vmin,110px)", top: "22%", dur: "6.8s", r: "-4deg", delay: 0.1 },
    { side: "right-[10%]", color: "#F38FB9", shade: "#E879A9", w: "clamp(40px,8vmin,80px)", top: "42%", dur: "5.8s", r: "6deg", delay: 0.25 },
  ];
  return (
    <>
      {items.map((b, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute ${b.side} ${i % 2 === 1 ? "hidden sm:block" : ""}`}
          style={{ top: b.top, width: b.w }}
          initial={{ y: "70vh", opacity: 0 }}
          animate={leaving ? { y: "-110vh", opacity: 1 } : { y: 0, opacity: 1 }}
          transition={
            leaving
              ? { duration: 1.2, ease: "easeIn", delay: i * 0.05 }
              : { type: "spring", stiffness: 40, damping: 12, delay: 0.4 + b.delay * 2 }
          }
        >
          <Balloon
            color={b.color}
            shade={b.shade}
            className="bob w-full drop-shadow-[0_10px_14px_rgba(232,121,169,0.25)]"
            style={{ animationDuration: b.dur, "--r": b.r } as React.CSSProperties}
          />
        </motion.div>
      ))}
    </>
  );
}
