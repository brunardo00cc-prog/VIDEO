import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const C = {
  cream: "#F6EEE3",
  creamDark: "#EADCC8",
  espresso: "#2A1A12",
  coffee: "#6B3F26",
  terracotta: "#E2683C",
  sage: "#7F9A6E",
  white: "#FFFFFF",
};

export const FPS = 30;
