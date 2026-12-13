/**
 * Nama font di desain asli (Canva) -> CSS font-family.
 * Nama asli selalu ditaruh paling depan: kalau kamu mendaftarkan file font berlisensi di
 * config font.custom (atau font itu terpasang di perangkat), font asli yang dipakai.
 */
const FALLBACK: Record<string, string> = {
  "New Icon Script": "var(--f-greatvibes), cursive",
  "Jimmy Script": "var(--f-alexbrush), cursive",
  Dreamy: "var(--f-sacramento), cursive",
  "Snell Roundhand": "var(--f-pinyon), cursive",
  "Courier PS": "var(--f-courierprime), monospace",
  "Courier New": "var(--f-courierprime), monospace",
  "One Little Font": "var(--f-patrick), cursive",
  "Canva Sans": "var(--f-dmsans), sans-serif",
  Lora: "var(--f-lora), serif",
  "Cormorant Garamond": "var(--f-cormorant), serif",
  Simonetta: "var(--f-simonetta), var(--f-amiri), serif",
  Arimo: "var(--f-arimo), sans-serif",
  Arial: "var(--f-arimo), sans-serif",
  "Work Sans": "var(--f-worksans), sans-serif",
  Poppins: "var(--f-poppins), sans-serif",
};

/** Font cover dimuat dan dipreload oleh next/font/local. */
const LOCAL: Record<string, string> = {
  "New Icon Script": "var(--f-newicon)",
  "Jimmy Script": "var(--f-jimmy)",
  Dreamy: "var(--f-dreamy)",
};

export function fontStack(name: string): string {
  if (LOCAL[name]) return `${LOCAL[name]}, ${FALLBACK[name]}`;
  return `"${name}", ${FALLBACK[name] ?? "serif"}`;
}

import { undangan } from "@/config/invitation";

/** Font pengganti punya ukuran glyph berbeda; faktor ini menyamakan ukuran visualnya.
 *  Otomatis tidak dipakai kalau font aslinya didaftarkan di config font.custom. */
const SIZE_FIX: Record<string, number> = { "New Icon Script": 0.78, "Snell Roundhand": 0.9 };
const custom = new Set(undangan.font.custom.map((f) => f.family));
export function sizeFix(name: string): number {
  return custom.has(name) ? 1 : (SIZE_FIX[name] ?? 1);
}
