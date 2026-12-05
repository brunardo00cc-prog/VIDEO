import { createContext, useContext } from "react";
import { DAY, Pal } from "./theme";

export const PalCtx = createContext<Pal>(DAY);
export const usePal = () => useContext(PalCtx);

// Pulso de beat: 1 justo en el golpe, cae a 0 en `decay` frames. Beats cada `period` frames desde `offset`.
export const BeatCtx = createContext<{ period: number; offset: number; on: boolean }>({ period: 15, offset: 0, on: false });
export const beatPulse = (frame: number, period: number, offset: number, decay = 7) => {
  const d = (((frame - offset) % period) + period) % period;
  return d < decay ? Math.pow(1 - d / decay, 2) : 0;
};
