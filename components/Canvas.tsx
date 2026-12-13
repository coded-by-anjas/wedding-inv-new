"use client";

import { createContext, useContext, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Anim, El, GroupEl, ImageEl, Section, ShapeEl, TextEl, TextStyle } from "@/lib/layoutTypes";
import { fill, resolvePath } from "@/lib/template";
import { fontStack, sizeFix } from "@/lib/fontStacks";
import { EmbedFrame } from "./embeds/EmbedFrame";
import { CopyButton } from "./embeds/CopyButton";
import { Rsvp } from "./embeds/Rsvp";
import { Countdown } from "./embeds/Countdown";
import type { InvData } from "@/lib/data";

export type CanvasCtx = { data: InvData; onOpen?: () => void };
export const Ctx = createContext<CanvasCtx | null>(null);
const useCtx = () => useContext(Ctx)!;

const r = (n: number) => Math.round(n * 1000) / 1000;
/** Satuan desain (kanvas lebar 1366) -> CSS. */
export const u = (n: number) => `calc(var(--u) * ${r(n)})`;

const COPY_INDEX: Record<string, number> = { LBY9fSQt1203tHFM: 0, LBt0vHYmvZ0f3lJr: 1 };

function animProps(anim: Anim | undefined, i: number, text?: string): { className: string; style: CSSProperties } {
  if (!anim) return { className: "el-in", style: {} };
  const base = anim.durationUs ? Math.min(2.2, anim.durationUs / 1e6 / 2.6) : 0.9;
  const delay = Math.min(i * 0.1, 1.1) + (anim.delayUs ? Math.min(1, anim.delayUs / 1e6 / 3) : 0);
  const style = { "--t": `${base}s`, "--d": `${delay.toFixed(2)}s` } as CSSProperties;
  if (anim.type === "typewriter" && text) {
    const n = Math.max(4, text.length);
    Object.assign(style, { "--t": `${Math.min(2.4, n * (anim.speed ?? 0.04))}s`, "--steps": n });
  }
  return { className: `a a-${anim.type}`, style };
}

function textCss(t: TextStyle, s: number): CSSProperties {
  return {
    fontFamily: fontStack(t.font),
    fontSize: u(t.size * s * sizeFix(t.font)),
    color: t.color,
    textAlign: (t.align as CSSProperties["textAlign"]) ?? "left",
    lineHeight: t.lineHeight ?? "1.4em",
    letterSpacing: t.letterSpacing,
    fontWeight: t.weight === "bold" ? 700 : undefined,
    fontStyle: t.style === "italic" ? "italic" : undefined,
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
  };
}

function findLink(el: El): string | undefined {
  if (el.type === "text") return el.link;
  if (el.type === "shape") return el.label?.link;
  if (el.type === "group") for (const c of el.children) { const l = findLink(c); if (l) return l; }
  return undefined;
}

function Linked({ link, children }: { link?: string; children: ReactNode }) {
  const { data, onOpen } = useCtx();
  if (!link) return <>{children}</>;
  if (link === "open")
    return <button type="button" className="el-link" onClick={onOpen} aria-label={data.cover.tombolBuka}>{children}</button>;
  let href = fill(link, data);
  if (link === "whatsapp") {
    const k = data.gift.kado;
    href = `https://wa.me/${k.nomorWhatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(k.pesanWhatsapp)}`;
  }
  return <a className="el-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** posisiFoto dari config untuk token {{x.foto}} / {{galeri.foto.N}}: x/y = geser (% bingkai), zoom = perbesar. */
type Posisi = { x?: number; y?: number; zoom?: number };
function posisiFor(token: string, data: unknown): Required<Posisi> {
  const m = token.match(/\{\{\s*([\w.]+?)\.foto(\.\d+)?\s*\}\}/);
  const p = (m ? resolvePath(data, `${m[1]}.posisiFoto${m[2] ?? ""}`) : undefined) as Posisi | undefined;
  return { x: Number(p?.x) || 0, y: Number(p?.y) || 0, zoom: Number(p?.zoom) > 0 ? Number(p?.zoom) : 1 };
}

function ImageNode({ el, s }: { el: ImageEl; s: number }) {
  const { data } = useCtx();
  const src = fill(el.src, data);
  const pos = posisiFor(el.src, data);
  const flipX = el.flags?.includes("G");
  const style: CSSProperties = {
    position: "absolute", left: u(el.crop.x * s), top: u(el.crop.y * s), width: u(el.crop.w * s), height: u(el.crop.h * s),
    maxWidth: "none", objectFit: "cover",
  };
  const moved = pos.x || pos.y || pos.zoom !== 1;
  // el.recolor: sudah diproses jadi putih-transparan di file webp-nya.
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", transform: flipX ? "scaleX(-1)" : undefined, opacity: el.transparency ? 1 - el.transparency : undefined }}>
      <div style={{ position: "absolute", inset: 0, transform: moved ? `translate(${pos.x}%, ${pos.y}%) scale(${pos.zoom})` : undefined }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" draggable={false} loading="lazy" decoding="async" style={style} />
      </div>
    </div>
  );
}

const RECT = /^M0 0L(\d+(?:\.\d+)?) 0L\1 (\d+(?:\.\d+)?)L0 \2Z$/;

function svgPosTransform(p: Required<Posisi>, vx: number, vy: number, vw: number, vh: number): string | undefined {
  if (!p.x && !p.y && p.zoom === 1) return undefined;
  const cx = vx + vw / 2, cy = vy + vh / 2;
  return `translate(${(p.x / 100) * vw + cx} ${(p.y / 100) * vh + cy}) scale(${p.zoom}) translate(${-cx} ${-cy})`;
}

function ShapeNode({ el, s }: { el: ShapeEl; s: number }) {
  const { data } = useCtx();
  const [vx, vy, vw, vh] = el.viewBox;
  const p0 = el.paths[0];
  let body: ReactNode;
  if (el.paths.length === 1 && p0 && RECT.test(p0.d) && !p0.image) {
    const rad = Math.min((p0.radius ?? 0) * s, (el.h * s) / 2);
    body = <div style={{ position: "absolute", inset: 0, background: p0.color, borderRadius: u(rad) }} />;
  } else {
    body = (
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} preserveAspectRatio="none" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden>
        {el.paths.map((p, k) =>
          p.image && p.imageBox ? (
            <g key={k}>
              <clipPath id={`c-${el.id}-${k}`}><path d={p.d} /></clipPath>
              <g clipPath={`url(#c-${el.id}-${k})`}>
                <g transform={svgPosTransform(posisiFor(p.image, data), vx, vy, vw, vh)}>
                  {/* skala dinormalkan supaya foto dengan rasio lain tidak gepeng (slice = crop otomatis) */}
                  <g transform={`scale(${vw / el.w} ${vh / el.h})`}>
                    <image href={fill(p.image, data)} x={(p.imageBox.x * el.w) / vw} y={(p.imageBox.y * el.h) / vh} width={(p.imageBox.w * el.w) / vw} height={(p.imageBox.h * el.h) / vh} preserveAspectRatio="xMidYMid slice" />
                  </g>
                </g>
              </g>
            </g>
          ) : (
            <path key={k} d={p.d} fill={p.color ?? "none"} />
          ),
        )}
      </svg>
    );
  }
  return (
    <>
      {body}
      {el.label && el.label.text.trim() ? (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...textCss(el.label, s) }}>
          {fill(el.label.text, data)}
        </div>
      ) : null}
    </>
  );
}

function GuestNode({ s, w }: { s: number; w: number }) {
  const { data } = useCtx();
  // Nama panjang otomatis dikecilkan supaya tetap muat.
  const fit = Math.max(0.55, Math.min(1, 22 / Math.max(22, data.guestName.length)));
  return (
    <div className="guest-block" style={{ fontSize: u(36 * s), width: u(w * s), ["--name-fit" as string]: fit }}>
      <div className="guest-greet" style={{ fontFamily: fontStack("Lora") }}>{data.tamu.sapaan}</div>
      <div className="guest-sub" style={{ fontFamily: fontStack("Lora") }}>{data.tamu.subSapaan}</div>
      <div className="guest-name" style={{ fontFamily: fontStack("Cormorant Garamond") }}>{data.guestName}</div>
    </div>
  );
}

/** Fit the rendered font, including wrapped lines, inside its reserved space. */
function TextNode({ el, s }: { el: TextEl; s: number }) {
  const { data } = useCtx();
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const value = fill(el.text, data);
  const single = !value.includes("\n") && el.h < el.size * 2;
  const fontSize = el.textOffset ? el.size * sizeFix(el.font) : Math.min(el.size * sizeFix(el.font), el.h / 1.5);

  useEffect(() => {
    if (el.textOffset) return;
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!frame || !content) return;

    function fit() {
      if (!frame || !content || !frame.clientWidth || !frame.clientHeight) return;
      // Reset before measuring so resizing back up restores the intended size.
      content.style.fontSize = u(fontSize * s);
      const base = parseFloat(getComputedStyle(content).fontSize);
      const styles = getComputedStyle(frame);
      const height = frame.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
      // scrollWidth/clientWidth use rounded CSS pixels. Comparing scrollWidth
      // with a fractional padding subtraction can report overflow at every
      // font size, driving even short names down to zero.
      const fits = () => content.scrollWidth <= content.clientWidth + 1 && content.scrollHeight <= Math.ceil(height) + 1;
      if (fits()) return;

      let low = 0;
      let high = base;
      for (let i = 0; i < 10; i++) {
        const mid = (low + high) / 2;
        content.style.fontSize = `${mid}px`;
        if (fits()) low = mid;
        else high = mid;
      }
      content.style.fontSize = `${low}px`;
    }

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    document.fonts.addEventListener("loadingdone", fit);
    let active = true;
    void document.fonts.ready.then(() => { if (active) fit(); });
    return () => {
      active = false;
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", fit);
    };
  }, [value, fontSize, s, el.font, el.lineHeight, el.textOffset, single]);

  return (
    <div ref={frameRef} className="canvas-text" style={{ fontSize: u(fontSize * s) }}>
      <div
        ref={contentRef}
        className="canvas-text-content"
        style={{
          ...textCss(el, s), fontSize: u(fontSize * s), whiteSpace: single ? "nowrap" : "pre-wrap",
          ...(el.textOffset ? { position: "absolute", left: u(el.textOffset.x * s), top: u(el.textOffset.y * s) } : {}),
        }}
      >
        {value}
      </div>
    </div>
  );
}

function Inner({ el, s }: { el: El; s: number }) {
  const { data } = useCtx();
  switch (el.type) {
    case "text":
      return <TextNode el={el} s={s} />;
    case "image":
      return <ImageNode el={el} s={s} />;
    case "shape":
      return <ShapeNode el={el} s={s} />;
    case "line":
      return <div style={{ position: "absolute", inset: 0, background: el.color }} />;
    case "group":
      return <Group el={el} s={s} />;
    case "guest":
      return <GuestNode s={s} w={el.w} />;
    case "embed": {
      const k = el.w / el.inner.w;
      return (
        <EmbedFrame innerW={el.inner.w} innerH={el.inner.h} scaleHint={k}>
          {el.kind === "copyButton" ? (
            <CopyButton text={data.gift.rekening[COPY_INDEX[el.id] ?? 0]?.nomor ?? ""} label={data.gift.tombolCopy} copied={data.gift.tombolCopied} />
          ) : el.kind === "rsvp" ? (
            <Rsvp guestName={data.isDefaultGuest ? "" : data.guestName} />
          ) : el.kind === "countdown" ? (
            <Countdown target={data.auto.targetCountdown} labels={data.countdown.label} ariaLabel={data.countdown.judul} />
          ) : null}
        </EmbedFrame>
      );
    }
  }
}

function Group({ el, s }: { el: GroupEl; s: number }) {
  const k = (el.w / el.inner.w) * s;
  return (
    <>
      {el.children.map((c, i) => (
        <Node key={c.id ?? i} el={c} s={k} i={i} nested />
      ))}
    </>
  );
}

function Node({ el, s, i, nested }: { el: El; s: number; i: number; nested?: boolean }) {
  const text = el.type === "text" ? el.text : undefined;
  const a = animProps(el.anim, i, text);
  const link = !nested || el.type === "group" ? findLink(el) : undefined;
  return (
    <div
      className="el"
      style={{
        left: u(el.x * s), top: u(el.y * s), width: u(el.w * s), height: u(el.h * s),
        transform: el.rot ? `rotate(${el.rot}deg)` : undefined,
      }}
    >
      <div className={a.className} style={a.style}>
        <Linked link={link}>
          <Inner el={el} s={s} />
        </Linked>
      </div>
    </div>
  );
}

export function SectionView({ section, className }: { section: Section; className?: string }) {
  const bg = section.bgImage;
  return (
    <section
      data-sec={section.index}
      className={`sec ${className ?? ""}`}
      style={{ height: u(section.h), backgroundColor: section.bgColor }}
    >
      {bg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={bg.src} alt="" aria-hidden className="sec-bg" style={{ left: u(bg.box.x), top: u(bg.box.y), width: u(bg.box.w), height: u(bg.box.h) }} />
      ) : null}
      {section.elements.map((el, i) => (
        <Node key={el.id ?? i} el={el} s={1} i={i} />
      ))}
    </section>
  );
}
