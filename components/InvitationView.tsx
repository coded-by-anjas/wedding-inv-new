"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import layoutJson from "@/lib/layout.json";
import type { El, Layout, Section } from "@/lib/layoutTypes";
import { buildData } from "@/lib/data";
import { Ctx, SectionView } from "./Canvas";
import { MusicToggle } from "./MusicToggle";

const layout = layoutJson as unknown as Layout;

/** Cover = halaman 1 desain asli + blok "Kepada Yth. <nama>" di antara bingkai dan tombol. */
function buildCover(sec: Section): Section {
  const isOpenGroup = (el: El) => el.type === "group" && el.children.some((c) => c.type === "text" && c.link === "open");
  const elements: El[] = sec.elements.map((el) => (isOpenGroup(el) ? { ...el, y: el.y + 150 } : el));
  elements.push({ type: "guest", id: "guest", x: 183, y: 1950, w: 1000, h: 250, anim: { type: "rise" } });
  return { ...sec, elements };
}

const coverSection = buildCover(layout.sections.find((s) => s.page === 0)!);
const mainSections = layout.sections.filter((s) => s.page !== 0);

export function InvitationView({ guestName }: { guestName: string | null }) {
  const data = useMemo(() => buildData(guestName), [guestName]);
  const [stage, setStage] = useState<"cover" | "closing" | "open">("cover");
  const [coverIn, setCoverIn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const musicSrc = data.musik.src;

  useEffect(() => {
    const t = requestAnimationFrame(() => setCoverIn(true));
    return () => cancelAnimationFrame(t);
  }, []);

  // Kunci scroll halaman selama cover tampil.
  useEffect(() => {
    document.documentElement.classList.toggle("lock", stage !== "open");
  }, [stage]);

  // Reveal each element once, including the lower parts of tall sections.
  useEffect(() => {
    if (stage !== "open") return;
    const root = mainRef.current;
    if (!root) return;
    const elements = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const reveal = (element: Element) => element.firstElementChild?.classList.add("is-visible");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(reveal);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -32px 0px" });
    elements.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, [stage]);

  function open() {
    window.scrollTo(0, 0);
    setStage("closing");
    setTimeout(() => setStage("open"), 1000);
    if (musicSrc && data.musik.putarSaatBuka && audioRef.current) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  function toggleMusic() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else {
      a.pause();
      setPlaying(false);
    }
  }

  return (
    <Ctx.Provider value={{ data, onOpen: open }}>
      <div ref={mainRef} className="canvas main" aria-hidden={stage === "cover"}>
        {mainSections.map((s) => (
          <SectionView key={s.id} section={s} />
        ))}
      </div>

      {stage !== "open" ? (
        <div className={`cover ${stage === "closing" ? "is-closing" : ""}`} style={{ backgroundImage: coverSection.bgImage ? `url(${coverSection.bgImage.src})` : undefined }}>
          <div className="canvas">
            <SectionView section={coverSection} className={coverIn ? "in" : ""} />
          </div>
        </div>
      ) : null}

      {musicSrc ? (
        <>
          <audio ref={audioRef} src={musicSrc} loop preload="none" />
          {stage !== "cover" ? <MusicToggle playing={playing} onToggle={toggleMusic} labelPlay={data.musik.labelPutar} labelStop={data.musik.labelMatikan} /> : null}
        </>
      ) : null}
    </Ctx.Provider>
  );
}
