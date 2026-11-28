import { interpolate, spring } from "remotion";
import { FPS } from "./theme";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Spring con mucho rebote y estabilización rápida
export const bouncy = (f: number, delay = 0) =>
  spring({ frame: f - delay, fps: FPS, config: { damping: 9, stiffness: 260, mass: 0.7 } });
export const snappy = (f: number, delay = 0) =>
  spring({ frame: f - delay, fps: FPS, config: { damping: 18, stiffness: 320, mass: 0.6 } });

// Salida rápida acelerada (0 -> 1)
export const exitP = (f: number, at: number, dur = 10) =>
  interpolate(f, [at, at + dur], [0, 1], { ...CL, easing: (t) => t * t * t });

// Velocidad numérica de una función de posición (px por frame)
export const vel = (fn: (f: number) => number, f: number) => fn(f) - fn(f - 1);

// Pulso en cada beat (1 en el golpe, cae a 0)
export const beatPulse = (f: number, period: number, offset = 0, decay = 14) => {
  const d = (((f - offset) % period) + period) % period;
  return d < decay ? Math.pow(1 - d / decay, 2) : 0;
};
