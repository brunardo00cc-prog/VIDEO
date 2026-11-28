import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMont } from "@remotion/google-fonts/Montserrat";

export const { fontFamily: inter } = loadInter("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: mont } = loadMont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const K = {
  green: "#00704A",
  glow: "#00C774",
  blue: "#007AFF",
  imsgGreen: "#34C759",
  gold: "#CBA258",
  black: "#000000",
};

export const FPS = 60;
export const DURATION = 15 * FPS; // 900
export const BEAT = 30; // 120 BPM a 60 fps: un golpe cada 30 frames
export const s = (sec: number) => Math.round(sec * FPS);
