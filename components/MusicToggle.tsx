"use client";

export function MusicToggle({ playing, onToggle, labelPlay, labelStop }: { playing: boolean; onToggle: () => void; labelPlay: string; labelStop: string }) {
  return (
    <button type="button" className={`music-toggle ${playing ? "is-playing" : ""}`} onClick={onToggle} aria-label={playing ? labelStop : labelPlay}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        {playing ? (
          <path fill="currentColor" d="M9 18V5l12-2v13a3 3 0 1 1-2-2.83V7.4l-8 1.34V18a3 3 0 1 1-2-2.83z" />
        ) : (
          <>
            <path fill="currentColor" d="M9 18V5l12-2v13a3 3 0 1 1-2-2.83V7.4l-8 1.34V18a3 3 0 1 1-2-2.83z" opacity=".5" />
            <path d="M3 3l18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  );
}
