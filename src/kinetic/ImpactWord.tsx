import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CL } from "./anim";
import { mont } from "./theme";

// 00:08–00:09 · Palabra gigante con golpe de cámara
export const ImpactWord: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const hit = interpolate(f, [0, 5], [1.35, 1], { ...CL, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const decay = Math.max(0, 1 - f / 22);
  const sx = Math.sin(f * 2.1) * 18 * decay;
  const sy = Math.cos(f * 2.7) * 12 * decay;
  const flash = interpolate(f, [0, 4], [0.5, 0], CL);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: mont,
          fontWeight: 900,
          fontSize: 230,
          lineHeight: 0.88,
          letterSpacing: -8,
          color: "#fff",
          textAlign: "center",
          transform: `translate(${sx}px, ${sy}px) scale(${hit})`,
          textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          width: 1040,
        }}
      >
        {text}
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};
