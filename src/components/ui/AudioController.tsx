"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Volume1, Volume2, VolumeX } from "lucide-react";
import type { SongControls } from "@/hooks/useBirthdaySong";
import { birthdayConfig } from "@/config/birthday";
import { SPRING_BOUNCY } from "@/lib/motion";

interface AudioControllerProps {
  song: SongControls;
  visible: boolean;
}

/** Kontrol volume + mute, plus tombol cadangan bila autoplay diblokir browser. */
export default function AudioController({ song, visible }: AudioControllerProps) {
  const level = song.muted ? 0 : song.volume;
  const Icon = level === 0 ? VolumeX : level < 0.5 ? Volume1 : Volume2;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="audio"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-end gap-3 p-3 sm:p-5"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.6 }}
        >
          <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/80 px-2 py-2 shadow-[0_8px_24px_-10px_rgba(232,121,169,0.6)] ring-1 ring-white backdrop-blur-md">
            <button
              type="button"
              onClick={song.toggleMute}
              aria-label={song.muted ? "Nyalakan suara" : "Matikan suara"}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#FFD6E7] text-[#C2477F] transition-transform hover:scale-110 active:scale-90"
            >
              <Icon size={18} />
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={level}
              onChange={(e) => song.setVolume(parseFloat(e.target.value))}
              aria-label="Volume"
              className="vol-range mr-2 hidden w-24 sm:block"
              style={{ ["--fill" as string]: `${level * 100}%` }}
            />
          </div>

          <AnimatePresence>
            {song.blocked && (
              <motion.button
                key="play"
                type="button"
                onClick={song.play}
                className="pointer-events-auto rounded-full bg-linear-to-r from-[#F8A8C8] to-[#E879A9] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_22px_-6px_rgba(232,121,169,0.8)]"
                initial={{ opacity: 0, scale: 0.6, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7 }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_BOUNCY}
              >
                {birthdayConfig.labels.playSong}
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
