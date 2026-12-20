import type { CSSProperties } from "react";
import { seeded } from "@/lib/motion";

interface FloatingHeartsProps {
  count?: number;
  seed?: number;
  colors?: readonly string[];
  className?: string;
}

const DEFAULT_COLORS = ["#F8A8C8", "#E879A9", "#FFD6E7", "#DCC6F5", "#FFB3D1"] as const;

/** Kado melayang murni CSS (ringan, deterministik sehingga aman untuk SSR). */
export default function FloatingHearts({
  count = 14,
  seed = 7,
  colors = DEFAULT_COLORS,
  className = "",
}: FloatingHeartsProps) {
  const rand = seeded(seed);
  const items = Array.from({ length: count }, (_, i) => {
    const size = 14 + Math.round(rand() * 26);
    return {
      key: i,
      left: `${(rand() * 96).toFixed(2)}%`,
      size,
      color: colors[Math.floor(rand() * colors.length)],
      duration: `${(11 + rand() * 11).toFixed(2)}s`,
      delay: `-${(rand() * 20).toFixed(2)}s`,
      drift: `${Math.round((rand() - 0.5) * 90)}px`,
      opacity: (0.4 + rand() * 0.35).toFixed(2),
    };
  });

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((h) => (
        <span
          key={h.key}
          className="heart-float"
          style={
            {
              left: h.left,
              width: h.size,
              height: h.size,
              animationDuration: h.duration,
              animationDelay: h.delay,
              "--drift": h.drift,
              "--o": h.opacity,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 24 24" width="100%" height="100%">
            <rect x="3" y="10" width="18" height="12" rx="2" fill={h.color} />
            <rect x="2" y="7" width="20" height="5" rx="1.5" fill={h.color} />
            <rect x="2" y="7" width="20" height="5" rx="1.5" fill="#fff" opacity=".28" />
            <rect x="10.5" y="7" width="3" height="15" fill="#fff" opacity=".9" />
            <path d="M12 7C9 7 6.5 5.8 7.5 3.8C8.8 1.6 11.4 4 12 7ZM12 7C15 7 17.5 5.8 16.5 3.8C15.2 1.6 12.6 4 12 7Z" fill="#fff" />
          </svg>
        </span>
      ))}
    </div>
  );
}
