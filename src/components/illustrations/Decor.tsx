import type { CSSProperties } from "react";
import { SPARKLE_D, seeded } from "@/lib/motion";

/** Bintang 4 sudut tunggal. */
export function Sparkle({ size = 16, color = "#fff", className = "", style }: {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden>
      <path d={SPARKLE_D} fill={color} />
    </svg>
  );
}

/** Taburan sparkle kecil yang berkedip (CSS). */
export function SparkleField({ count = 18, seed = 3 }: { count?: number; seed?: number }) {
  const rand = seeded(seed);
  const colors = ["#fff", "#FFE7A8", "#F8A8C8", "#DCC6F5"];
  const items = Array.from({ length: count }, (_, i) => ({
    key: i,
    left: `${(rand() * 100).toFixed(2)}%`,
    top: `${(rand() * 100).toFixed(2)}%`,
    size: 8 + Math.round(rand() * 14),
    color: colors[Math.floor(rand() * colors.length)],
    duration: `${(2.2 + rand() * 2.8).toFixed(2)}s`,
    delay: `-${(rand() * 5).toFixed(2)}s`,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {items.map((s) => (
        <Sparkle
          key={s.key}
          size={s.size}
          color={s.color}
          className="twinkle absolute"
          style={{ left: s.left, top: s.top, animationDuration: s.duration, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}

/** Balon dengan tali. */
export function Balloon({ color = "#F8A8C8", shade = "#E879A9", className = "", style }: {
  color?: string;
  shade?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 80 150" className={className} style={style} aria-hidden>
      <path d="M40 112 C36 124 46 130 40 148" fill="none" stroke="#C9A6BC" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 104 L33 114 L47 114 Z" fill={shade} />
      <ellipse cx="40" cy="52" rx="34" ry="46" fill={color} />
      <path d="M40 98 C20 94 6 74 8 50" fill="none" stroke={shade} strokeOpacity=".25" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="27" cy="34" rx="7" ry="13" fill="#fff" opacity=".55" transform="rotate(20 27 34)" />
    </svg>
  );
}

/** Bunting segitiga di bagian atas layar. */
export function Bunting({ className = "" }: { className?: string }) {
  const colors = ["#F8A8C8", "#FFFFFF", "#DCC6F5", "#E879A9", "#FFD6E7"];
  const flags = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1400 120" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M-10 14 Q 350 90 700 14 T 1410 14" fill="none" stroke="#C9A6BC" strokeWidth="3" />
      {flags.map((i) => {
        const x = 40 + i * 100;
        // posisi mengikuti lengkung tali (aproksimasi parabola dua segmen)
        const seg = x < 700 ? x / 700 : (x - 700) / 700;
        const y = 14 + 62 * Math.sin(seg * Math.PI) * 0.97;
        return (
          <path
            key={i}
            d={`M${x - 26} ${y} L${x + 26} ${y} L${x} ${y + 56} Z`}
            fill={colors[i % colors.length]}
            stroke="#E879A9"
            strokeOpacity=".25"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

/** Pita dekoratif melengkung. */
export function Ribbon({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d="M8 150 C 40 110 20 70 70 50 S 130 30 152 8" fill="none" stroke="#F8A8C8" strokeWidth="9" strokeLinecap="round" />
      <path d="M8 150 C 40 110 20 70 70 50 S 130 30 152 8" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 10" />
      <g transform="translate(112 34)">
        <path d="M0 0 C-22 -18 -26 8 -6 6 Z" fill="#E879A9" />
        <path d="M0 0 C22 -18 26 8 6 6 Z" fill="#F8A8C8" />
        <circle r="6" fill="#E879A9" />
      </g>
    </svg>
  );
}
