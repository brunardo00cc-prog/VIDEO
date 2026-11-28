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
