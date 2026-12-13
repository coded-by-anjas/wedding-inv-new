import { undangan, type Undangan } from "@/config/invitation";

const pad = (n: number) => String(n).padStart(2, "0");

/** Nilai turunan yang dihitung otomatis dari config (tanggal, kalender, kartu rekening, countdown). */
export function hitungOtomatis(u: Undangan = undangan) {
  const [y, m, d] = u.acara.tanggal.split("-").map(Number);
  const base = Date.UTC(y, m - 1, d);
  const kalender =
    u.acara.kalender.length === 5
      ? u.acara.kalender
      : [-2, -1, 0, 1, 2].map((off) => {
          const t = new Date(base + off * 86400000);
          return { hari: u.acara.namaHari[t.getUTCDay()], tanggal: pad(t.getUTCDate()) };
        });
  return {
    labelTanggal: u.acara.labelTanggal || `${pad(d)}.${pad(m)}.${y}`,
    labelBulan: u.acara.labelBulan || `${u.acara.namaBulan[m - 1]} ${y}`,
    kalender,
    kartuRekening: u.gift.rekening.map((r) => `${r.bank} ${r.nomor}\n${u.gift.awalanAtasNama} ${r.atasNama}`),
    targetCountdown: `${u.acara.tanggal}T${u.acara.jamCountdown}:00${u.acara.zonaWaktu}`,
  };
}

/** Data lengkap yang dipakai renderer: config + nilai otomatis + nama tamu. */
export function buildData(guestName: string | null) {
  return {
    ...undangan,
    auto: hitungOtomatis(),
    guestName: guestName ?? undangan.tamu.namaDefault,
    isDefaultGuest: !guestName,
  };
}

export type InvData = ReturnType<typeof buildData>;
