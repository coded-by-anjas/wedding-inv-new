"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Render konten embed di ukuran aslinya (px) lalu diskalakan ke kotak elemen, seperti iframe Canva. */
export function EmbedFrame({ innerW, innerH, children }: { innerW: number; innerH: number; scaleHint?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / innerW);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [innerW]);
  return (
    <div ref={ref} style={{ position: "absolute", inset: 0 }}>
      <div
        className="embed-inner"
        style={{ width: innerW, height: innerH, transform: `scale(${scale})`, transformOrigin: "0 0", visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}
