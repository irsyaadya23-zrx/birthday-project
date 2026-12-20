"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { useId, useMemo, type ReactNode } from "react";
import { HEART_D, seeded } from "@/lib/motion";

const TILE = 1200;

interface CityBackgroundProps {
  /** Jarak tempuh "kamera" (px) — memicu semua lapisan parallax. */
  offset: MotionValue<number>;
  /** Skala viewport → px. */
  scale: number;
  width: number;
  roadHeight: number;
}

/* ───────────────────────── strip parallax yang berulang ───────────────────────── */

function Strip({
  offset,
  factor,
  scale,
  width,
  vbH,
  bottom,
  children,
  z = 0,
}: {
  offset: MotionValue<number>;
  factor: number;
  scale: number;
  width: number;
  vbH: number;
  bottom: number;
  children: ReactNode;
  z?: number;
}) {
  const id = "tile" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const tilePx = TILE * scale;
  const copies = Math.ceil(width / tilePx) + 2;
  const x = useTransform(offset, (v) => -((v * factor) % tilePx));

  return (
    <motion.div
      className="pointer-events-none absolute left-0 will-change-transform"
      style={{ x, bottom, width: tilePx * copies, height: vbH * scale, zIndex: z }}
    >
      <svg width={tilePx * copies} height={vbH * scale} viewBox={`0 0 ${TILE * copies} ${vbH}`} style={{ display: "block" }}>
        <defs>
          <g id={id}>{children}</g>
        </defs>
        {Array.from({ length: copies }, (_, i) => (
          <use key={i} href={`#${id}`} x={i * TILE} />
        ))}
      </svg>
    </motion.div>
  );
}

/* ───────────────────────── generator gedung ───────────────────────── */

interface BuildingSpec {
  x: number;
  w: number;
  h: number;
  color: string;
  trim: string;
  roof: number;
  seed: number;
}

function genBuildings(seed: number, count: number, minH: number, maxH: number, palette: [string, string][]): BuildingSpec[] {
  const rand = seeded(seed);
  const raw = Array.from({ length: count }, () => 0.65 + rand() * 0.8);
  const sum = raw.reduce((a, b) => a + b, 0);
  let x = 0;
  return raw.map((r, i) => {
    const w = (r / sum) * TILE;
    const [color, trim] = palette[Math.floor(rand() * palette.length)];
    const b = { x, w, h: minH + rand() * (maxH - minH), color, trim, roof: Math.floor(rand() * 4), seed: seed * 31 + i };
    x += w;
    return b;
  });
}

function Building({ b, baseY, detail }: { b: BuildingSpec; baseY: number; detail: boolean }) {
  const rand = seeded(b.seed);
  const top = baseY - b.h;
  const cols = Math.max(1, Math.floor((b.w - 26) / 38));
  const rows = Math.max(1, Math.floor((b.h - (detail ? 90 : 40)) / 50));
  const cw = (b.w - 26) / cols;
  const wins: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = rand() > 0.62;
      const blink = lit && rand() > 0.6;
      wins.push(
        <rect
          key={`${r}-${c}`}
          x={b.x + 13 + c * cw + (cw - 22) / 2}
          y={top + 26 + r * 50}
          width="22"
          height="30"
          rx="6"
          fill={lit ? "#FFF1B8" : "#FFFFFF"}
          opacity={lit ? 0.95 : detail ? 0.55 : 0.35}
          className={blink ? "win-glow" : undefined}
          style={blink ? { animationDuration: `${3 + rand() * 4}s`, animationDelay: `-${rand() * 4}s` } : undefined}
        />,
      );
    }
  }
  const cx = b.x + b.w / 2;
  return (
    <g>
      {/* atap */}
      {b.roof === 1 && <path d={`M${b.x - 4} ${top + 2} L${cx} ${top - 38} L${b.x + b.w + 4} ${top + 2}Z`} fill={b.trim} />}
      {b.roof === 2 && <path d={`M${b.x + 6} ${top + 2} Q${cx} ${top - 70} ${b.x + b.w - 6} ${top + 2}Z`} fill={b.trim} />}
      {b.roof === 3 && (
        <g>
          <rect x={cx - 3} y={top - 44} width="6" height="46" fill={b.trim} />
          <circle cx={cx} cy={top - 48} r="7" fill="#F8A8C8" />
        </g>
      )}
      <rect x={b.x} y={top} width={b.w} height={b.h} rx="10" fill={b.color} />
      <rect x={b.x - 4} y={top - 8} width={b.w + 8} height="16" rx="8" fill={b.trim} />
      {wins}
      {detail && (
        <g>
          {/* pintu + kanopi bergaris */}
          <rect x={cx - 17} y={baseY - 46} width="34" height="46" rx="10" fill="#fff" opacity=".9" />
          <circle cx={cx + 8} cy={baseY - 22} r="2.4" fill="#E879A9" />
          <path d={`M${cx - 30} ${baseY - 52} h60 l6 14 h-72z`} fill="#F8A8C8" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${cx - 30 + i * 18 - 3} ${baseY - 52} h9 l-2 14 h-9z`} fill="#fff" opacity=".85" />
          ))}
          {rand() > 0.5 && (
            <path d={HEART_D} transform={`translate(${cx - 12} ${top + b.h * 0.5 - 12})`} fill="#fff" opacity=".85" />
          )}
        </g>
      )}
    </g>
  );
}

const FAR_PALETTE: [string, string][] = [
  ["#F6D9EA", "#EBC4DD"],
  ["#EAD9F8", "#DCC6F5"],
  ["#FBE3EE", "#F3CFE0"],
];
const NEAR_PALETTE: [string, string][] = [
  ["#F9B6D1", "#EE8DB5"],
  ["#FFE0EC", "#F8A8C8"],
  ["#DCC6F5", "#C3A3EB"],
  ["#FFD0E2", "#F38FB9"],
  ["#FDEBF3", "#F8A8C8"],
];

function FarSkyline() {
  const list = useMemo(() => genBuildings(3, 9, 130, 290, FAR_PALETTE), []);
  return (
    <g opacity=".75">
      {list.map((b, i) => (
        <Building key={i} b={b} baseY={330} detail={false} />
      ))}
    </g>
  );
}

function NearBuildings() {
  const list = useMemo(() => genBuildings(8, 6, 190, 350, NEAR_PALETTE), []);
  return (
    <g>
      {list.map((b, i) => (
        <Building key={i} b={b} baseY={380} detail />
      ))}
    </g>
  );
}

/* ───────────────────────── dekorasi jalan ───────────────────────── */

function Tree({ x, s = 1, tone = 0 }: { x: number; s?: number; tone?: number }) {
  const c = [
    ["#F9B7D3", "#F391BB", "#FFD2E4"],
    ["#F5A3C6", "#EC7DAC", "#FFC4DC"],
  ][tone % 2];
  return (
    <g transform={`translate(${x} 260) scale(${s}) translate(0 -260)`}>
      <g className="sway" style={{ animationDuration: `${5 + tone}s` }}>
        <path d="M-6 260 L-4 190 Q0 180 4 190 L6 260Z" fill="#B07A94" />
        <circle cx="-34" cy="170" r="42" fill={c[1]} />
        <circle cx="34" cy="172" r="40" fill={c[1]} />
        <circle cx="0" cy="130" r="56" fill={c[0]} />
        <circle cx="-14" cy="112" r="14" fill={c[2]} opacity=".8" />
        {[[-30, 150], [26, 130], [8, 168], [-6, 104], [40, 166]].map(([a, b], i) => (
          <circle key={i} cx={a} cy={b} r="4" fill="#fff" opacity=".7" />
        ))}
      </g>
    </g>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-4" y="90" width="8" height="170" rx="4" fill="#9A7B8D" />
      <path d="M0 96 Q0 70 24 70" fill="none" stroke="#9A7B8D" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="24" cy="130" rx="42" ry="46" fill="#FFF1B8" opacity=".16" />
      <path d="M12 70 h26 l-4 14 h-18z" fill="#E879A9" />
      <ellipse cx="25" cy="87" rx="9" ry="6" fill="#FFF1B8" />
      <path d={HEART_D} transform="translate(-12 150) scale(.9)" fill="#F8A8C8" />
      <rect x="-12" y="254" width="24" height="8" rx="4" fill="#9A7B8D" />
    </g>
  );
}

function Bush({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 262) scale(${s})`}>
      <circle cx="-16" cy="-12" r="18" fill="#9ED8B0" />
      <circle cx="14" cy="-14" r="20" fill="#8BCBA0" />
      <circle cx="0" cy="-22" r="18" fill="#A9E0BA" />
      {[[-14, -18], [10, -26], [18, -10], [-4, -8]].map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r="4" fill={i % 2 ? "#FFD6E7" : "#fff"} />
      ))}
    </g>
  );
}

function Mailbox({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-3" y="226" width="6" height="36" fill="#9A7B8D" />
      <rect x="-18" y="204" width="36" height="26" rx="10" fill="#F8A8C8" stroke="#E879A9" strokeWidth="2" />
      <path d={HEART_D} transform="translate(-6 207) scale(.5)" fill="#fff" />
    </g>
  );
}

function Bench({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-34" y="226" width="68" height="9" rx="4" fill="#C39AB1" />
      <rect x="-34" y="208" width="68" height="8" rx="4" fill="#C39AB1" />
      <rect x="-28" y="235" width="6" height="26" fill="#9A7B8D" />
      <rect x="22" y="235" width="6" height="26" fill="#9A7B8D" />
    </g>
  );
}

function StreetDecor() {
  return (
    <g>
      <Tree x={90} s={1.05} tone={0} />
      <Lamp x={250} />
      <Bush x={330} />
      <Mailbox x={420} />
      <Tree x={560} s={0.9} tone={1} />
      <Bench x={700} />
      <Lamp x={820} />
      <Bush x={890} s={0.85} />
      <Tree x={1020} s={1.1} tone={1} />
      <Bush x={1130} s={0.9} />
    </g>
  );
}

function RoadMarks() {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={i * 200 + 20} y="40" width="110" height="9" rx="4.5" fill="#FFE9F2" />
      ))}
    </g>
  );
}

function SidewalkTicks() {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={i * 100 + 18} y="6" width="3" height="20" rx="1.5" fill="#F3B9D1" opacity=".7" />
      ))}
    </g>
  );
}

function Foreground() {
  const rand = seeded(5);
  return (
    <g>
      {Array.from({ length: 14 }, (_, i) => {
        const x = i * 86 + rand() * 30;
        return (
          <g key={i} transform={`translate(${x} 70)`}>
            <path d="M0 0 V-18" stroke="#8BCBA0" strokeWidth="3" strokeLinecap="round" />
            <circle cy="-24" r="7" fill={["#FFD6E7", "#fff", "#DCC6F5"][i % 3]} />
            <circle cy="-24" r="2.6" fill="#FFE08A" />
          </g>
        );
      })}
    </g>
  );
}

/* ───────────────────────── langit ───────────────────────── */

function Clouds({ height }: { height: number }) {
  const cloud = (w: number, o = 1) => (
    <svg viewBox="0 0 200 90" width={w} style={{ opacity: o, display: "block" }}>
      <g fill="#fff">
        <ellipse cx="100" cy="62" rx="88" ry="22" />
        <circle cx="62" cy="46" r="26" />
        <circle cx="104" cy="34" r="32" />
        <circle cx="144" cy="48" r="24" />
      </g>
    </svg>
  );
  const items = [
    { top: 0.08, w: 190, dur: 95, delay: -20, o: 0.95 },
    { top: 0.2, w: 120, dur: 130, delay: -80, o: 0.75 },
    { top: 0.13, w: 150, dur: 110, delay: -50, o: 0.85 },
    { top: 0.3, w: 100, dur: 150, delay: -120, o: 0.6 },
  ];
  return (
    <>
      {items.map((c, i) => (
        <div key={i} className="cloud" style={{ top: height * c.top, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}>
          {cloud(c.w, c.o)}
        </div>
      ))}
    </>
  );
}

/* ───────────────────────── komposisi ───────────────────────── */

export default function CityBackground({ offset, scale, width, roadHeight }: CityBackgroundProps) {
  const sidewalk = roadHeight * 0.34;
  const asphalt = roadHeight - sidewalk;

  return (
    <div className="absolute inset-0 isolate overflow-hidden" aria-hidden>
      {/* langit */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #FFC9DF 0%, #FFDDEB 38%, #FFEFF5 66%, #FFF6EC 100%)" }}
      />
      <div className="absolute left-[12%] top-[10%] h-[18vmin] w-[18vmin] rounded-full bg-[#FFF3C4] opacity-80 blur-[2px]" />
      <div className="absolute left-[12%] top-[10%] h-[18vmin] w-[18vmin] scale-[1.9] rounded-full bg-[#FFF3C4] opacity-30 blur-2xl" />
      <Clouds height={400} />

      <Strip offset={offset} factor={0.1} scale={scale} width={width} vbH={340} bottom={roadHeight - 6} z={1}>
        <FarSkyline />
      </Strip>
      <Strip offset={offset} factor={0.28} scale={scale} width={width} vbH={430} bottom={roadHeight - 8} z={2}>
        <NearBuildings />
      </Strip>

      {/* trotoar */}
      <div className="absolute inset-x-0 z-[3]" style={{ bottom: asphalt, height: sidewalk, background: "linear-gradient(180deg,#FFE9F2,#FFD6E7)" }} />
      <Strip offset={offset} factor={0.62} scale={scale} width={width} vbH={270} bottom={asphalt - 2} z={4}>
        <StreetDecor />
      </Strip>
      <Strip offset={offset} factor={0.9} scale={scale} width={width} vbH={30} bottom={asphalt + sidewalk * 0.1} z={4}>
        <SidewalkTicks />
      </Strip>

      {/* aspal */}
      <div
        className="absolute inset-x-0 bottom-0 z-[5]"
        style={{ height: asphalt, background: "linear-gradient(180deg,#B795AC 0%,#A57F98 100%)", boxShadow: "inset 0 6px 0 #E3B8CE" }}
      />
      <Strip offset={offset} factor={1} scale={scale} width={width} vbH={60} bottom={asphalt * 0.34} z={6}>
        <RoadMarks />
      </Strip>
    </div>
  );
}

/** Lapisan depan (lewat di depan truk) untuk parallax lebih dalam. */
export function CityForeground({ offset, scale, width }: Pick<CityBackgroundProps, "offset" | "scale" | "width">) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
      <Strip offset={offset} factor={1.45} scale={scale} width={width} vbH={90} bottom={0} z={1}>
        <Foreground />
      </Strip>
    </div>
  );
}
