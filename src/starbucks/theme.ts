import { loadFont } from "@remotion/google-fonts/Sora";
import { loadFont as loadHand } from "@remotion/google-fonts/Caveat";

export const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});
export const { fontFamily: handFamily } = loadHand("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

// Paleta inspirada en los verdes de la marca (no oficial)
export const G = {
  green: "#00704A",
  accent: "#00754A",
  house: "#1E3932",
  deep: "#13251F",
  light: "#D4E9E2",
  mint: "#E9F3EE",
  gold: "#CBA258",
  cream: "#F2F0EB",
  white: "#FFFFFF",
  ink: "#1E3932",
};

export const FPS = 30;
export const TOTAL = 750; // 25 s

// Paletas del mapa: día (versión 1) y noche (versión rock)
export const DAY = {
  night: false,
  bg: "#EAF3EE",
  fog: "234,243,238",
  vignette: "rgba(19,37,31,0.28)",
  ground: ["#EEF4F0", "#E3EEE7", "#D3E7DA", "#C6E0CF"],
  hill: "#BFDBC9",
  hillLine: "#A9CDB7",
  rows: "#4E9470",
  river: ["#B6D9DA", "#D3ECEC"],
  city: "#F5F9F6",
  block: "#E1ECE5",
  park: "#BFDDC9",
  roastPlaza: "#E9DFD0",
  storePlaza: "#FFFFFF",
  casing: "#FFFFFF",
  dash: "#9CC4B1",
  route: "#00704A",
  routeGlow: 0.25,
  stopFill: "#FFFFFF",
  buildings: ["#FFFFFF", "#F3F7F4", "#E2EEE7", "#CFE3D7"],
  side: ["#BBD3C6", "#A9C7B8"],
  winOff: "#9DBFAF",
  winLit: 0.7,
  text: "#1E3932",
  card: "rgba(255,255,255,0.95)",
  cardText: "#1E3932",
  cardBorder: "transparent",
};
export const NIGHT: typeof DAY = {
  night: true,
  bg: "#161A18",
  fog: "22,26,24",
  vignette: "rgba(0,0,0,0.6)",
  ground: ["#1A1F1C", "#1B231F", "#18261F", "#142219"],
  hill: "#1C2E25",
  hillLine: "#25443A",
  rows: "#1E6044",
  river: ["#15313A", "#1D4A55"],
  city: "#121614",
  block: "#1F2724",
  park: "#18392A",
  roastPlaza: "#2D261C",
  storePlaza: "#20302A",
  casing: "#2A3833",
  dash: "#3F6456",
  route: "#00B26A",
  routeGlow: 0.45,
  stopFill: "#121614",
  buildings: ["#2B3531", "#27312D", "#303D38", "#36453F"],
  side: ["#1B2421", "#151D1A"],
  winOff: "#3A4944",
  winLit: 0.45,
  text: "#FFFFFF",
  card: "rgba(36,34,33,0.88)",
  cardText: "#FFFFFF",
  cardBorder: "rgba(0,178,106,0.75)",
};
export type Pal = typeof DAY;
