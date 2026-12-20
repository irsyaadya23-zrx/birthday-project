"use client";

import { useEffect, useState } from "react";

export interface Viewport {
  w: number;
  h: number;
}

/** Ukuran viewport. Hanya dipakai di komponen yang dirender setelah interaksi (bukan di SSR). */
export function useViewport(): Viewport {
  const [vp, setVp] = useState<Viewport>(() =>
    typeof window === "undefined"
      ? { w: 1280, h: 800 }
      : { w: window.innerWidth, h: window.innerHeight },
  );

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return vp;
}
