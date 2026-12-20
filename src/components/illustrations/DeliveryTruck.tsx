"use client";

import { motion, type MotionValue } from "framer-motion";
import { splitMessage } from "@/config/birthday";
import { HEART_D, SPARKLE_D, seeded } from "@/lib/motion";
import BirthdayCake from "./BirthdayCake";

export type TruckPhase = "driving" | "arrived" | "bounce" | "opening" | "revealed";

interface DeliveryTruckProps {
  phase: TruckPhase;
  message: string;
  /** Rotasi roda (derajat), digerakkan dari luar agar sinkron dengan jarak tempuh. */
  wheelRotate: MotionValue<number>;
  /** Getaran suspensi (unit SVG). */
  suspensionY: MotionValue<number>;
  className?: string;
}

const OUTLINE = "#C2477F";
const OPEN_X = 50;
const OPEN_Y = 46;
const OPEN_W = 390;
const OPEN_H = 168;
const MID = OPEN_X + OPEN_W / 2;
const DOOR_W = OPEN_W / 2;

function Wheel({ cx, cy, r = 31, rotate }: { cx: number; cy: number; r?: number; rotate: MotionValue<number> }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2} fill="#3F2F3A" />
      <circle cx={cx} cy={cy} r={r} fill="#594451" />
      <motion.g style={{ rotate, originX: 0.5, originY: 0.5 }}>
        <circle cx={cx} cy={cy} r={r * 0.66} fill="#FFD6E7" stroke="#F8A8C8" strokeWidth="2" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={cx} cy={cy - r * 0.34} rx="3.4" ry={r * 0.24} fill="#fff" transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
        <circle cx={cx} cy={cy} r={r * 0.2} fill="#E879A9" />
        <circle cx={cx} cy={cy - r * 0.56} r="2.2" fill="#E879A9" />
      </motion.g>
      <circle cx={cx} cy={cy} r={r * 0.07} fill="#fff" />
    </g>
  );
}

function Fender({ cx, cy = 232, r = 41 }: { cx: number; cy?: number; r?: number }) {
  return <path d={`M${cx - r} ${cy + 18} A${r} ${r} 0 0 1 ${cx + r} ${cy + 18} Z`} fill="#D45B92" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />;
}

function MiniHeart({ x, y, s = 0.6, fill = "#fff", opacity = 1 }: { x: number; y: number; s?: number; fill?: string; opacity?: number }) {
  return <path d={HEART_D} transform={`translate(${x - 12 * s} ${y - 12 * s}) scale(${s})`} fill={fill} opacity={opacity} />;
}

/** Teks spesial yang menjadi bagian dari ilustrasi container (ikut bergerak & terbelah mengikuti pintu). */
function ContainerBranding({ message }: { message: string }) {
  const [l1, l2] = splitMessage(message);
  const font = { fontFamily: "var(--font-jakarta), system-ui, sans-serif", fontWeight: 600 } as const;
  const stroke = { stroke: "#B8467F", strokeWidth: 5, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  return (
    <g>
      {/* garis dekoratif pengiriman */}
      <path d={`M${OPEN_X + 18} 76 H${OPEN_X + OPEN_W - 18}`} stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeDasharray="10 7" strokeLinecap="round" />
      <path d={`M${OPEN_X + 18} 199 H${OPEN_X + OPEN_W - 18}`} stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeDasharray="10 7" strokeLinecap="round" />
      {/* label kecil kiri */}
      <g transform={`translate(${OPEN_X + 18} 54)`}>
        <rect width="150" height="17" rx="8.5" fill="#fff" />
        <text x="22" y="12.4" fontSize="10" fill="#C2477F" style={{ ...font, fontWeight: 700 }} letterSpacing="1.2">MINGGIR-MINGGIR</text>
      </g>
      {/* barcode kanan */}
      <g transform={`translate(${OPEN_X + OPEN_W - 112} 52)`}>
        <rect width="94" height="19" rx="5" fill="#fff" />
        {Array.from({ length: 22 }, (_, i) => (
          <rect key={i} x={6 + i * 3.8} y="3.5" width={i % 3 === 0 ? 2.6 : 1.4} height="12" fill="#B8467F" />
        ))}
      </g>

      <text x={MID} y="124" textAnchor="middle" fontSize="35" fill="#fff" style={font} {...stroke}>{l1}</text>
      <text x={MID} y="166" textAnchor="middle" fontSize="35" fill="#fff" style={font} {...stroke}>{l2}</text>

      {/* label tujuan */}
      <g transform={`translate(${OPEN_X + 18} 189)`}>
        <text y="0" fontSize="9.5" fill="#fff" fillOpacity=".92" style={{ ...font, fontWeight: 700 }} letterSpacing="1.6">EXPRESS • FRAGILE • AWAS</text>
      </g>
    </g>
  );
}

/** Sparkle berkedip di sekitar tulisan saat truk berhenti. */
function TextSparkles({ active }: { active: boolean }) {
  const spots = [
    { x: 70, y: 100, s: 1, d: 0 },
    { x: 150, y: 86, s: 0.7, d: 0.3 },
    { x: 240, y: 92, s: 0.9, d: 0.6 },
    { x: 330, y: 84, s: 0.65, d: 0.15 },
    { x: 418, y: 108, s: 1, d: 0.45 },
    { x: 96, y: 186, s: 0.75, d: 0.5 },
    { x: 214, y: 182, s: 0.6, d: 0.2 },
    { x: 322, y: 184, s: 0.85, d: 0.7 },
    { x: 410, y: 176, s: 0.7, d: 0.35 },
  ];
  return (
    <g>
      {spots.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s * 0.9})`}>
          <motion.path
            d={SPARKLE_D}
            fill="#FFF6C2"
            transform="translate(-12 -12)"
            initial={false}
            animate={active ? { opacity: [0, 1, 0], scale: [0.2, 1, 0.2], rotate: [0, 90, 180] } : { opacity: 0 }}
            transition={active ? { duration: 1.6, repeat: Infinity, delay: s.d, ease: "easeInOut" } : { duration: 0.2 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
        </g>
      ))}
    </g>
  );
}

/** Percikan pink-keemasan yang keluar dari container saat terbuka. */
function OpeningSparks({ active }: { active: boolean }) {
  const rand = seeded(77);
  const sparks = Array.from({ length: 16 }, (_, i) => ({
    i,
    x: OPEN_X + 30 + rand() * (OPEN_W - 60),
    dx: (rand() - 0.5) * 80,
    rise: 90 + rand() * 120,
    s: 0.4 + rand() * 0.7,
    delay: rand() * 1.4,
    heart: rand() > 0.6,
  }));
  return (
    <g>
      {sparks.map((p) => (
        <g key={p.i} transform={`translate(${p.x - 12} ${OPEN_Y + OPEN_H * 0.5 + 12})`}>
          <motion.path
            d={p.heart ? HEART_D : SPARKLE_D}
            fill={p.heart ? "#FFB3D1" : "#FFE7A8"}
            initial={false}
            animate={
              active
                ? { opacity: [0, 1, 0], x: p.dx, y: [-OPEN_H * 0.35, -OPEN_H * 0.35 - p.rise], scale: [0.2, p.s, 0.2] }
                : { opacity: 0 }
            }
            transition={active ? { duration: 2.4, repeat: Infinity, delay: p.delay, ease: "easeOut" } : { duration: 0.2 }}
            style={{ originX: 0.5, originY: 0.5 }}
          />
        </g>
      ))}
    </g>
  );
}

export default function DeliveryTruck({ phase, message, wheelRotate, suspensionY, className }: DeliveryTruckProps) {
  const open = phase === "opening" || phase === "revealed";
  const stopped = phase !== "driving";
  const doorT = { duration: 1.7, ease: [0.65, 0, 0.35, 1] as const };

  return (
    <svg viewBox="0 -34 740 340" className={className} style={{ overflow: "visible" }} role="img" aria-label={`Truk pengiriman: ${message}`}>
      <defs>
        <linearGradient id="tkBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9A9CB" />
          <stop offset="1" stopColor="#EE74A9" />
        </linearGradient>
        <linearGradient id="tkDoor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F38FB9" />
          <stop offset="1" stopColor="#E15A98" />
        </linearGradient>
        <linearGradient id="tkInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4C9" />
          <stop offset="0.6" stopColor="#FFD9E8" />
          <stop offset="1" stopColor="#FFB3D1" />
        </linearGradient>
        <radialGradient id="tkGlow">
          <stop offset="0" stopColor="#FFF0B8" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#FFC4DC" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFC4DC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tkGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4E8FF" />
          <stop offset="1" stopColor="#CFE6FF" />
        </linearGradient>
        <clipPath id="tkOpening">
          <rect x={OPEN_X} y={OPEN_Y} width={OPEN_W} height={OPEN_H} rx="10" />
        </clipPath>
        <clipPath id="tkDoorL">
          <rect x={OPEN_X} y={OPEN_Y} width={DOOR_W} height={OPEN_H} />
        </clipPath>
        <clipPath id="tkDoorR">
          <rect x={MID} y={OPEN_Y} width={DOOR_W} height={OPEN_H} />
        </clipPath>
        <clipPath id="tkCab">
          <path d="M484 232 V104 Q484 84 506 84 H592 Q614 84 626 104 L662 160 Q670 172 688 174 L706 176 Q720 178 720 194 V232 Z" />
        </clipPath>
        <clipPath id="tkWindow">
          <path d="M502 104 H588 Q600 104 608 118 L634 160 H502 Z" />
        </clipPath>
      </defs>

      {/* cahaya hangat di luar container */}
      <motion.ellipse
        cx={MID}
        cy={130}
        rx={330}
        ry={190}
        fill="url(#tkGlow)"
        initial={false}
        animate={open ? { opacity: [0, 1, 0.85], scale: [0.5, 1.15, 1] } : { opacity: 0, scale: 0.5 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      {/* cahaya tumpah ke jalan */}
      <motion.ellipse
        cx={MID}
        cy={292}
        rx={240}
        ry={22}
        fill="#FFE7A8"
        initial={false}
        animate={open ? { opacity: 0.55 } : { opacity: 0 }}
        transition={{ duration: 1.6, delay: 0.4 }}
        style={{ filter: "blur(10px)" }}
      />
      {/* bayangan truk */}
      <ellipse cx="360" cy="296" rx="350" ry="12" fill="#6E3D5A" opacity=".28" />

      {/* ═════ BADAN TRUK (ikut suspensi) ═════ */}
      <motion.g style={{ y: suspensionY }}>
        {/* sasis */}
        <rect x="14" y="228" width="708" height="22" rx="8" fill="#9A3F70" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="14" y="236" width="40" height="14" rx="5" fill="#FFD6E7" />

        {/* ── container ── */}
        <rect x="14" y="12" width="462" height="222" rx="16" fill="url(#tkBody)" stroke={OUTLINE} strokeWidth="3" />
        {/* rusuk bergelombang */}
        {Array.from({ length: 17 }, (_, i) => (
          <rect key={i} x={26 + i * 27} y="30" width="5" height="176" rx="2.5" fill="#fff" opacity=".12" />
        ))}
        {/* rim atas & bawah */}
        <rect x="14" y="12" width="462" height="26" rx="13" fill="#fff" stroke={OUTLINE} strokeWidth="3" />
        <rect x="14" y="214" width="462" height="20" rx="10" fill="#fff" stroke={OUTLINE} strokeWidth="3" />
        {[40, 92, 144, 196, 248, 300, 352, 404, 446].map((x) => (
          <circle key={x} cx={x} cy="25" r="3.6" fill="#F8A8C8" />
        ))}
        {[40, 92, 144, 196, 248, 300, 352, 404, 446].map((x) => (
          <circle key={x} cx={x} cy="224" r="3.6" fill="#F8A8C8" />
        ))}

        {/* pita hadiah di atap */}
        <g transform="translate(245 12)">
          <path d="M-8 0 C-48 -36 -64 -4 -22 -2 Z" fill="#fff" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M8 0 C48 -36 64 -4 22 -2 Z" fill="#fff" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-6 -2 L-26 20 L-12 18 L-6 4Z M6 -2 L26 20 L12 18 L6 4Z" fill="#FFD6E7" stroke={OUTLINE} strokeWidth="2" strokeLinejoin="round" />
          <circle cy="-4" r="9" fill="#FFB3D1" stroke={OUTLINE} strokeWidth="2.5" />
          <path d="M-34 -14 Q-40 -4 -26 -6" fill="none" stroke="#F8A8C8" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* bukaan container */}
        <rect x={OPEN_X - 4} y={OPEN_Y - 4} width={OPEN_W + 8} height={OPEN_H + 8} rx="14" fill="#fff" stroke={OUTLINE} strokeWidth="2.5" />
        <g clipPath="url(#tkOpening)">
          {/* interior bercahaya */}
          <rect x={OPEN_X} y={OPEN_Y} width={OPEN_W} height={OPEN_H} fill="url(#tkInterior)" />
          <ellipse cx={MID} cy={OPEN_Y + OPEN_H * 0.5} rx={170} ry={90} fill="url(#tkGlow)" />
          <rect x={OPEN_X} y={OPEN_Y + OPEN_H - 16} width={OPEN_W} height="16" fill="#F59AC0" />
          {/* sinar */}
          <motion.g
            initial={false}
            animate={open ? { opacity: [0, 0.9, 0.6] } : { opacity: 0 }}
            transition={{ duration: 1.8 }}
          >
            {[-60, -30, 0, 30, 60].map((a) => (
              <path key={a} d={`M${MID} ${OPEN_Y + OPEN_H} L${MID - 22} ${OPEN_Y - 40} L${MID + 22} ${OPEN_Y - 40} Z`} fill="#fff" opacity=".28" transform={`rotate(${a} ${MID} ${OPEN_Y + OPEN_H})`} />
            ))}
          </motion.g>
          {/* kue mini naik perlahan dari dalam */}
          <motion.g
            initial={false}
            animate={phase === "revealed" ? { y: 0 } : open ? { y: [200, 0] } : { y: 200 }}
            transition={open ? { type: "spring", stiffness: 55, damping: 11, delay: 0.9 } : { duration: 0 }}
          >
            <BirthdayCake x={MID - 70} y={OPEN_Y + OPEN_H - 168} width={140} height={168} flame="lit" animateIn={false} />
          </motion.g>

          {/* pintu kiri */}
          <motion.g initial={false} animate={{ x: open ? -DOOR_W - 6 : 0 }} transition={doorT}>
            <rect x={OPEN_X} y={OPEN_Y} width={DOOR_W} height={OPEN_H} fill="url(#tkDoor)" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={OPEN_X + 8 + i * 24} y={OPEN_Y} width="4" height={OPEN_H} fill="#fff" opacity=".13" />
            ))}
            <g clipPath="url(#tkDoorL)">
              <ContainerBranding message={message} />
            </g>
            <rect x={MID - 3} y={OPEN_Y} width="3" height={OPEN_H} fill="#B8467F" opacity=".55" />
          </motion.g>
          {/* pintu kanan */}
          <motion.g initial={false} animate={{ x: open ? DOOR_W + 6 : 0 }} transition={doorT}>
            <rect x={MID} y={OPEN_Y} width={DOOR_W} height={OPEN_H} fill="url(#tkDoor)" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={MID + 8 + i * 24} y={OPEN_Y} width="4" height={OPEN_H} fill="#fff" opacity=".13" />
            ))}
            <g clipPath="url(#tkDoorR)">
              <ContainerBranding message={message} />
            </g>
          </motion.g>
          <OpeningSparks active={open} />
          {/* bayangan tepi dalam */}
          <rect x={OPEN_X} y={OPEN_Y} width={OPEN_W} height={OPEN_H} fill="none" stroke="#B8467F" strokeOpacity=".25" strokeWidth="8" />
        </g>

        {/* sparkle di sekitar tulisan, tampil saat truk berhenti & pintu masih tertutup */}
        <TextSparkles active={stopped && !open} />

        {/* ── kabin ── */}
        {/* knalpot */}
        <rect x="470" y="60" width="9" height="110" rx="4" fill="#D45B92" stroke={OUTLINE} strokeWidth="2" />
        <rect x="467" y="54" width="15" height="9" rx="4" fill="#9A3F70" />
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={474}
            cy={50}
            r={7}
            fill="#fff"
            initial={false}
            animate={{ opacity: [0, 0.7, 0], y: [0, -26, -52], x: [0, -10 - i * 4, -26 - i * 6], scale: [0.4, 1.2, 1.9] }}
            transition={{ duration: stopped ? 2.4 : 1.1, repeat: Infinity, delay: i * (stopped ? 0.8 : 0.37), ease: "easeOut" }}
          />
        ))}

        <path d="M484 232 V104 Q484 84 506 84 H592 Q614 84 626 104 L662 160 Q670 172 688 174 L706 176 Q720 178 720 194 V232 Z" fill="#fff" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
        <g clipPath="url(#tkCab)">
          <rect x="484" y="188" width="240" height="50" fill="url(#tkBody)" />
          <path d="M484 186 H724" stroke="#fff" strokeWidth="6" />
          <rect x="484" y="84" width="14" height="150" fill="#FFD6E7" opacity=".7" />
        </g>
        <path d="M484 232 V104 Q484 84 506 84 H592 Q614 84 626 104 L662 160 Q670 172 688 174 L706 176 Q720 178 720 194 V232 Z" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />

        {/* kaca + pengemudi */}
        <path d="M502 104 H588 Q600 104 608 118 L634 160 H502 Z" fill="url(#tkGlass)" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
        <g clipPath="url(#tkWindow)">
          <path d="M560 100 L520 164 M586 100 L546 164" stroke="#fff" strokeWidth="9" opacity=".5" />
          <motion.g animate={{ y: [0, -2, 0], rotate: [-3, 3, -3] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} style={{ originX: 0.5, originY: 1 }}>
            <circle cx="530" cy="126" r="9" fill="#F8A8C8" stroke="#E879A9" strokeWidth="1.5" />
            <circle cx="571" cy="126" r="9" fill="#F8A8C8" stroke="#E879A9" strokeWidth="1.5" />
            <circle cx="550" cy="142" r="26" fill="#F8A8C8" stroke="#E879A9" strokeWidth="1.8" />
            <ellipse cx="550" cy="150" rx="11" ry="8" fill="#FFE3EF" />
            <circle cx="541" cy="138" r="2.6" fill="#594451" />
            <circle cx="559" cy="138" r="2.6" fill="#594451" />
            <ellipse cx="550" cy="146" rx="3.2" ry="2.2" fill="#8B4A68" />
            <path d="M545 152 Q550 157 555 152" fill="none" stroke="#594451" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="532" cy="147" rx="5" ry="3.2" fill="#FF8DB5" opacity=".6" />
            <ellipse cx="568" cy="147" rx="5" ry="3.2" fill="#FF8DB5" opacity=".6" />
            <path d="M538 112 L550 88 L562 112Z" fill="#DCC6F5" stroke="#B58BE0" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="550" cy="88" r="3.5" fill="#fff" />
          </motion.g>
          <rect x="502" y="150" width="140" height="14" fill="#fff" opacity=".0" />
        </g>

        {/* detail kabin */}
        <path d="M562 168 V230" stroke={OUTLINE} strokeWidth="2" strokeOpacity=".5" />
        <rect x="548" y="176" width="12" height="5" rx="2.5" fill="#fff" stroke={OUTLINE} strokeWidth="1.5" />
        <MiniHeart x={612} y={210} s={0.95} fill="#fff" />
        <rect x="496" y="120" width="8" height="34" rx="4" fill="#9A3F70" stroke={OUTLINE} strokeWidth="1.5" />
        {/* lampu depan */}
        <motion.path
          d="M716 192 L790 168 L790 222 Z"
          fill="#FFF3B0"
          initial={false}
          animate={{ opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <circle cx="712" cy="193" r="9" fill="#FFF3B0" stroke={OUTLINE} strokeWidth="2.2" />
        <circle cx="709" cy="190" r="3" fill="#fff" />
        <rect x="706" y="212" width="22" height="16" rx="6" fill="#FFD6E7" stroke={OUTLINE} strokeWidth="2.2" />
        <rect x="652" y="206" width="38" height="16" rx="4" fill="#fff" stroke={OUTLINE} strokeWidth="1.8" />
        <text x="671" y="218" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2477F" style={{ fontFamily: "var(--font-jakarta), sans-serif" }}>HBD♡</text>
        {/* lampu belakang */}
        <rect x="8" y="196" width="10" height="26" rx="4" fill="#FF6B9A" stroke={OUTLINE} strokeWidth="2" />
      </motion.g>

      {/* ═════ ROTASI RODA (tidak ikut suspensi penuh) ═════ */}
      <Fender cx={104} />
      <Fender cx={170} />
      <Fender cx={540} />
      <Fender cx={640} />
      <Wheel cx={104} cy={264} rotate={wheelRotate} />
      <Wheel cx={170} cy={264} rotate={wheelRotate} />
      <Wheel cx={540} cy={264} rotate={wheelRotate} />
      <Wheel cx={640} cy={264} rotate={wheelRotate} />
    </svg>
  );
}
