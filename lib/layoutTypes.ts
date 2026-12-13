export type Box = { x: number; y: number; w: number; h: number };
export type Anim = { type: string; dir?: string; durationUs?: number; delayUs?: number; speed?: number };
type Base = Box & { id: string; rot?: number; anim?: Anim };
export type TextStyle = {
  text: string; font: string; size: number; color?: string; align?: string;
  lineHeight?: string; letterSpacing?: string; weight?: string; style?: string; link?: string;
};
export type TextEl = Base & TextStyle & {
  type: "text"; origLen?: number;
  /** Offset tipografi dari layout referensi; ukuran dan baris dipertahankan. */
  textOffset?: { x: number; y: number };
};
export type ImageEl = Base & { type: "image"; src: string; crop: Box; recolor?: Record<string, string>; flags?: string[]; transparency?: number };
export type ShapePath = { d: string; color?: string; image?: string; imageBox?: Box; radius?: number; stroke?: unknown };
export type ShapeEl = Base & { type: "shape"; viewBox: [number, number, number, number]; paths: ShapePath[]; label?: TextStyle };
export type GroupEl = Base & { type: "group"; inner: { w: number; h: number }; children: El[] };
export type LineEl = Base & { type: "line"; color?: string; thickness?: number };
export type EmbedEl = Base & { type: "embed"; kind: "copyButton" | "rsvp" | "countdown" | "embed"; inner: { w: number; h: number } };
export type GuestEl = Base & { type: "guest" };
export type El = TextEl | ImageEl | ShapeEl | GroupEl | LineEl | EmbedEl | GuestEl;
export type Section = {
  page: number; index: number; id: string; w: number; h: number; bgColor?: string;
  bgImage?: { src: string; box: Box }; elements: El[];
};
export type Layout = { designWidth: number; sections: Section[] };
