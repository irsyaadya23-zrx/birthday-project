"use client";

import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Sparkle } from "@/components/illustrations/Decor";
import { SPRING_BOUNCY } from "@/lib/motion";

interface BirthdayButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "soft";
  className?: string;
}

const SPARKS = [
  { x: -46, y: -24, s: 14, d: 0 },
  { x: 52, y: -28, s: 11, d: 0.08 },
  { x: -62, y: 10, s: 9, d: 0.16 },
  { x: 66, y: 12, s: 13, d: 0.04 },
  { x: 8, y: -38, s: 10, d: 0.12 },
];

/** Tombol pill pink gradient dengan sparkle saat hover & animasi tap. */
export default function BirthdayButton({
  children,
  onClick,
  disabled,
  variant = "primary",
  className = "",
}: BirthdayButtonProps) {
  const [hover, setHover] = useState(false);
  const primary = variant === "primary";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      whileHover={disabled ? undefined : { scale: 1.06, y: -3 }}
      whileTap={disabled ? undefined : { scale: 0.92, y: 1 }}
      transition={SPRING_BOUNCY}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold tracking-wide outline-none focus-visible:ring-4 focus-visible:ring-white/80 disabled:cursor-default sm:px-10 sm:text-lg ${
        primary
          ? "bg-linear-to-r from-[#F8A8C8] via-[#F38FB9] to-[#E879A9] text-white shadow-[0_10px_30px_-6px_rgba(232,121,169,0.7),inset_0_2px_0_rgba(255,255,255,0.45)]"
          : "bg-white/90 text-[#C2477F] shadow-[0_8px_24px_-8px_rgba(232,121,169,0.55)] ring-2 ring-[#FFD6E7]"
      } ${className}`}
    >
      <span className="relative z-10 drop-shadow-[0_1px_0_rgba(194,71,127,0.35)]">{children}</span>
      {/* kilau di atas tombol */}
      <span className="pointer-events-none absolute inset-x-6 top-1.5 h-2 rounded-full bg-white/35 blur-[2px]" />
      {SPARKS.map((sp, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute left-1/2 top-1/2"
          initial={false}
          animate={
            hover
              ? { x: sp.x, y: sp.y, scale: [0, 1.2, 0.9], opacity: [0, 1, 1], rotate: 90 }
              : { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }
          }
          transition={{ duration: 0.5, delay: hover ? sp.d : 0, ease: "easeOut" }}
        >
          <Sparkle size={sp.s} color={primary ? "#FFF3B0" : "#F8A8C8"} className="-translate-x-1/2 -translate-y-1/2" />
        </motion.span>
      ))}
    </motion.button>
  );
}
