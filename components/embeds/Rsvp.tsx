"use client";

import { useEffect, useState, type FormEvent } from "react";
import { undangan } from "@/config/invitation";

/**
 * RSVP & ucapan — disimpan di localStorage browser tamu (tanpa backend).
 * Semua teks diambil dari config: undangan.rsvp.
 * Tiap tamu hanya melihat ucapan contoh (config) + ucapan yang dia kirim sendiri.
 * Untuk RSVP bersama (semua tamu saling lihat) perlu backend, lihat README.
 */
type Kehadiran = "hadir" | "tidak";
type Entry = { nama: string; kehadiran: Kehadiran; ucapan: string; tanggal: string };
const KEY = "wedding-rsvp-v2";

function fmt(d: string) {
  const t = new Date(d);
  if (isNaN(t.getTime())) return d;
  return t.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function Badge({ ok }: { ok: boolean }) {
  return ok ? (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <polygon points="12.00,0.50 14.48,2.73 17.75,2.04 18.79,5.21 21.96,6.25 21.27,9.52 23.50,12.00 21.27,14.48 21.96,17.75 18.79,18.79 17.75,21.96 14.48,21.27 12.00,23.50 9.52,21.27 6.25,21.96 5.21,18.79 2.04,17.75 2.73,14.48 0.50,12.00 2.73,9.52 2.04,6.25 5.21,5.21 6.25,2.04 9.52,2.73" fill="#636B2F" />
      <path d="M7.4 12.4l3.1 3.1 6.2-6.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#a24d45" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Rsvp({ guestName }: { guestName?: string }) {
  const { form, daftar, contohUcapan } = undangan.rsvp;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [kehadiran, setKehadiran] = useState<Kehadiran>("hadir");
  const [nama, setNama] = useState(guestName ?? "");
  const [ucapan, setUcapan] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEntries(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {
      /* abaikan */
    }
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!nama.trim()) {
      setFeedback({ ok: false, text: form.pesanNamaKosong });
      return;
    }
    const entry: Entry = { nama: nama.trim().slice(0, 80), kehadiran, ucapan: ucapan.trim().slice(0, 500), tanggal: new Date().toISOString() };
    const next = [entry, ...entries];
    setEntries(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* abaikan */
    }
    setUcapan("");
    setFeedback({ ok: true, text: form.pesanSukses });
  }

  const all: Entry[] = [...entries, ...contohUcapan];

  return (
    <div className="rsvp-root">
      <div className="rsvp-shell">
        <section className="rsvp-card">
          <header className="rsvp-center">
            <div className="heart-mark">♥</div>
            <h1 className="head-title">{form.judul}</h1>
            <p className="head-sub">{form.subjudul}</p>
          </header>
          <form className="rsvp-form" onSubmit={submit} noValidate>
            <fieldset>
              <legend className="lbl">{form.labelKehadiran}</legend>
              <div className="att-grid">
                {(["hadir", "tidak"] as const).map((v) => (
                  <label key={v} className={`att-option ${kehadiran === v ? "is-selected" : ""}`}>
                    <input type="radio" name="kehadiran" value={v} checked={kehadiran === v} onChange={() => setKehadiran(v)} />
                    <span className="att-face">
                      <span className="att-dot" aria-hidden />
                      <span className="att-text">{v === "hadir" ? form.hadir : form.tidakHadir}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-field">
              <label className="lbl" htmlFor="rsvp-name">{form.labelNama}</label>
              <input id="rsvp-name" className="field-control" type="text" autoComplete="name" placeholder={form.placeholderNama} value={nama} onChange={(e) => setNama(e.target.value)} />
            </div>
            <div className="mt-field">
              <label className="lbl" htmlFor="rsvp-msg">{form.labelUcapan}</label>
              <textarea id="rsvp-msg" className="field-control rsvp-textarea" maxLength={500} placeholder={form.placeholderUcapan} value={ucapan} onChange={(e) => setUcapan(e.target.value)} />
            </div>
            <p className={`rsvp-feedback ${feedback ? (feedback.ok ? "ok" : "err") : ""}`} aria-live="polite">{feedback?.text}</p>
            <button type="submit" className="submit-button">{form.tombolKirim}</button>
          </form>
        </section>

        <section className="wall-wrap">
          <div className="wall-head">
            <h2 className="wall-title">{daftar.judul}</h2>
            <div className="wall-count">{all.length}</div>
          </div>
          <div className="rsvp-list">
            {all.length === 0 ? <p className="rsvp-empty">{daftar.kosong}</p> : null}
            {all.map((en, i) => (
              <article key={i} className="rsvp-entry">
                <div className="entry-head">
                  <h3 className="entry-name">{en.nama}</h3>
                  <span className="entry-badge" title={en.kehadiran === "hadir" ? form.hadir : form.tidakHadir}><Badge ok={en.kehadiran === "hadir"} /></span>
                </div>
                {en.ucapan ? <p className="entry-message">{en.ucapan}</p> : null}
                <p className="entry-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>{fmt(en.tanggal)}</span>
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
