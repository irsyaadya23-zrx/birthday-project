/**
 * Semua teks & data yang bisa diubah ada di sini.
 * Ganti `name`, `address`, dan pesan lain tanpa menyentuh komponen.
 */
export const birthdayConfig = {
  name: "Dinoy",
  address: "Jl. Nangka 12",
  greeting:
    "Today is all about you! Semoga hari-harimu selalu dipenuhi kebahagiaan dan hal-hal indah yang nggak pernah berhenti datang. You deserve all the happiness in the world!",
  finalMessage:
    "May all your wishes come true. Keep smiling, and keep shining!",
  containerMessage: "A Special Delivery for You",
  closingNote: "Made for you. ",
  songPath: "/audio/happy-birthday.mp3",
  labels: {
    openGift: "Buka Kado",
    blowCandle: "Tiup Lilinnya",
    playSong: "Putar Lagu",
    replay: "Replay Surprise",
    onTheWay: "Hadiah spesialmu sedang meluncur…",
    makeAWish: "Make a wish… ✨",
  },
} as const;

export type BirthdayConfig = typeof birthdayConfig;

/** Bagi kalimat container menjadi dua baris seimbang (di batas kata). */
export function splitMessage(message: string): [string, string] {
  const words = message.trim().split(/\s+/);
  if (words.length < 2) return [message, ""];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    const diff = Math.abs(a - b);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}
