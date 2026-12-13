/**
 * Ubah segmen URL jadi nama tamu.
 *  /budi-santoso        -> "Budi Santoso"
 *  /Budi%20Santoso      -> "Budi Santoso"
 *  /bapak-andi-dan-keluarga -> "Bapak Andi Dan Keluarga"
 */
export function parseGuestName(raw: string | undefined | null): string | null {
  if (!raw) return null;
  let s = raw;
  try {
    s = decodeURIComponent(raw);
  } catch {
    /* biarkan apa adanya */
  }
  s = s.replace(/\+/g, " ");
  if (!/\s/.test(s)) s = s.replace(/[-_]+/g, " ");
  s = s.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!s) return null;
  // Kalau semuanya huruf kecil, kapitalkan tiap kata.
  if (s === s.toLowerCase()) s = s.replace(/(^|\s)(\S)/g, (_, a: string, b: string) => a + b.toUpperCase());
  return s;
}
