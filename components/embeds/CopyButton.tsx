"use client";

import { useState } from "react";

export function CopyButton({ text, label, copied }: { text: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  }
  return (
    <div className="copy-page">
      <button type="button" className={`copy-button ${done ? "is-copied" : ""}`} onClick={copy} aria-label={`${label} ${text}`}>
        {done ? copied : label}
      </button>
    </div>
  );
}
