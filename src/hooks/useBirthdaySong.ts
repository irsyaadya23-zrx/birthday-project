"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface SongControls {
  playing: boolean;
  /** Autoplay ditolak browser → tampilkan tombol manual. */
  blocked: boolean;
  /** File gagal dimuat → animasi tetap jalan tanpa suara. */
  failed: boolean;
  muted: boolean;
  volume: number;
  /** Panggil di dalam handler klik untuk "membuka kunci" audio. */
  prime: () => void;
  play: () => void;
  fadeOut: (ms?: number) => void;
  stop: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
}

/** Satu instance <audio> per experience; tidak ikut ter-recreate saat re-render. */
export function useBirthdaySong(src: string): SongControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const volumeRef = useRef(0.8);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.8);

  const clearFade = () => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  };

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = src;
    audio.volume = volumeRef.current;

    const onPlaying = () => setPlaying(true);
    const onStop = () => setPlaying(false);
    const onError = () => {
      setFailed(true);
      setPlaying(false);
    };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onStop);
    audio.addEventListener("ended", onStop);
    audio.addEventListener("error", onError);
    audioRef.current = audio;

    return () => {
      clearFade();
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onStop);
      audio.removeEventListener("ended", onStop);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, [src]);

  const prime = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // Memutar & menjeda saat gesture pengguna agar play() berikutnya diizinkan browser.
    const wasMuted = audio.muted;
    audio.muted = true;
    audio
      .play()
      .then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.muted = wasMuted;
      })
      .catch(() => {
        audio.muted = wasMuted;
      });
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    audio.volume = volumeRef.current;
    audio
      .play()
      .then(() => setBlocked(false))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "NotAllowedError") setBlocked(true);
        else setFailed(true);
      });
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    clearFade();
    setBlocked(false);
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = volumeRef.current;
  }, []);

  const fadeOut = useCallback((ms = 1800) => {
    const audio = audioRef.current;
    if (!audio || audio.paused) return;
    clearFade();
    const steps = 20;
    const start = audio.volume;
    let i = 0;
    fadeRef.current = window.setInterval(() => {
      i += 1;
      audio.volume = Math.max(0, start * (1 - i / steps));
      if (i >= steps) {
        clearFade();
        audio.pause();
        audio.currentTime = 0;
        audio.volume = volumeRef.current;
      }
    }, ms / steps);
  }, []);

  const setVolume = useCallback((v: number) => {
    volumeRef.current = v;
    setVolumeState(v);
    if (audioRef.current) audioRef.current.volume = v;
    if (v > 0) {
      setMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (audioRef.current) audioRef.current.muted = next;
      return next;
    });
  }, []);

  return { playing, blocked, failed, muted, volume, prime, play, fadeOut, stop, setVolume, toggleMute };
}
