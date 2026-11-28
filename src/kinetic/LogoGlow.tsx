import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { beatPulse, CL, exitP, snappy } from "./anim";
import { CupMark } from "./CupMark";
import { BEAT, K } from "./theme";

// 00:00–00:02 · Círculo verde con glow que late con el beat y revela el ícono
export const LogoGlow: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = beatPulse(f, BEAT, 0, 18);
  const grow = snappy(f, 0);
  const reveal = snappy(f, 40);
  const iconBlur = interpolate(reveal, [0, 1], [30, 0], CL);
  const out = exitP(f, 108, 12);
  const r = 260 * grow * (1 + pulse * 0.09) * (1 + out * 2.5);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle at 50% 45%, #13A46B 0%, ${K.green} 60%, #005236 100%)`,
          boxShadow: `0 0 ${80 + pulse * 120}px ${20 + pulse * 30}px rgba(0,199,116,${0.45 + pulse * 0.35}), 0 0 300px 60px rgba(0,112,74,0.35)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - out * 0.6,
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(reveal, [0, 1], [2.6, 1]) * (1 + pulse * 0.04)})`,
            filter: `blur(${iconBlur}px) drop-shadow(0 0 30px rgba(255,255,255,0.55))`,
            opacity: Math.min(1, reveal * 1.4) * (1 - out),
          }}
        >
          <CupMark size={230} sleeve={K.green} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
