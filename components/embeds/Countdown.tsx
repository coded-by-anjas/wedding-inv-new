"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

export function Countdown({ target, labels, ariaLabel }: { target: string; labels: { hari: string; jam: string; menit: string; detik: string }; ariaLabel?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const diff = now == null ? 0 : Math.max(0, new Date(target).getTime() - now);
  const sec = Math.floor(diff / 1000);
  const parts = [
    { v: Math.floor(sec / 86400), l: labels.hari },
    { v: Math.floor((sec % 86400) / 3600), l: labels.jam },
    { v: Math.floor((sec % 3600) / 60), l: labels.menit },
    { v: sec % 60, l: labels.detik },
  ];
  return (
    <div className="timer-shell" aria-label={ariaLabel}>
      <div className="timer-row">
        {parts.map((p, i) => (
          <div key={p.l} style={{ display: "contents" }}>
            {i > 0 ? <span className="timer-separator" aria-hidden>:</span> : null}
            <div className="timer-unit">
              <span className="timer-value" suppressHydrationWarning>{pad(p.v)}</span>
              <span className="timer-label">{p.l}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
