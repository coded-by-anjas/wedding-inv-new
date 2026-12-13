import {
  Lora, Cormorant_Garamond, Simonetta, Amiri, Work_Sans, Poppins, Arimo,
  Great_Vibes, Alex_Brush, Sacramento, Courier_Prime, Patrick_Hand, Pinyon_Script, DM_Sans,
} from "next/font/google";
import localFont from "next/font/local";

const newIconScript = localFont({ src: "../public/fonts/new-icon-script.woff", weight: "400", variable: "--f-newicon", display: "swap" });
const jimmyScript = localFont({ src: "../public/fonts/jimmy-script.woff", weight: "300", variable: "--f-jimmy", display: "swap" });
const dreamy = localFont({ src: "../public/fonts/dreamy.woff", weight: "400", variable: "--f-dreamy", display: "swap" });

// Font gratis (Google). Font Canva berbayar diganti font yang mirip (lihat FONT_STACKS).
const lora = Lora({ subsets: ["latin"], variable: "--f-lora", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-cormorant", display: "swap" });
const simonetta = Simonetta({ subsets: ["latin"], weight: ["400"], variable: "--f-simonetta", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400"], variable: "--f-amiri", display: "swap", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--f-worksans", display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-poppins", display: "swap", preload: false });
const arimo = Arimo({ subsets: ["latin"], variable: "--f-arimo", display: "swap", preload: false });
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: ["400"], variable: "--f-greatvibes", display: "swap" });
const alexBrush = Alex_Brush({ subsets: ["latin"], weight: ["400"], variable: "--f-alexbrush", display: "swap" });
const sacramento = Sacramento({ subsets: ["latin"], weight: ["400"], variable: "--f-sacramento", display: "swap" });
const courierPrime = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-courierprime", display: "swap" });
const patrickHand = Patrick_Hand({ subsets: ["latin"], weight: ["400"], variable: "--f-patrick", display: "swap" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: ["400"], variable: "--f-pinyon", display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap", preload: false });

export const fontVariables = [
  lora, cormorant, simonetta, amiri, workSans, poppins, arimo, greatVibes, alexBrush, sacramento,
  courierPrime, patrickHand, pinyon, dmSans,
  newIconScript, jimmyScript, dreamy,
].map((f) => f.variable).join(" ");
