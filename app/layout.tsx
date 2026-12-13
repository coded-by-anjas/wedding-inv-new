import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { undangan } from "@/config/invitation";
import "./globals.css";

export const metadata: Metadata = {
  title: undangan.meta.judul,
  description: undangan.meta.deskripsi,
  openGraph: { title: undangan.meta.judul, description: undangan.meta.deskripsi, images: [undangan.meta.gambarPreview] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#491311" };

const customFontCss = undangan.font.custom
  .map((f) => `@font-face{font-family:"${f.family}";src:url("${f.src}");font-weight:${f.weight ?? "normal"};font-style:${f.style ?? "normal"};font-display:swap}`)
  .join("");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={fontVariables}>
      <head>{customFontCss ? <style dangerouslySetInnerHTML={{ __html: customFontCss }} /> : null}</head>
      <body>{children}</body>
    </html>
  );
}
