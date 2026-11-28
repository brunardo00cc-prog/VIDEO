import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { bouncy, CL, exitP, snappy, vel } from "./anim";
import { MotionBlur } from "./MotionBlur";
import { inter, K } from "./theme";

// 00:09–00:13 · Tarjeta estilo "Lyrics": línea por línea con escala y desenfoque
const LINES = [
  { text: "Tu café favorito", at: 20 },
  { text: "Listo cuando llegás.", at: 120 },
];

export const LyricsCard: React.FC = () => {
  const f = useCurrentFrame();
  const yAt = (fr: number) => (1 - bouncy(fr, 0)) * 1400 + exitP(fr, 222, 16) * 1800;
  const y = yAt(f);
  const v = vel(yAt, f);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: inter }}>
      <MotionBlur vy={v} style={{ transform: `translateY(${y}px)` }}>
        <div
          style={{
            width: 960,
            height: 1180,
            borderRadius: 70,
            padding: "70px 64px",
            background: `radial-gradient(circle at 20% 10%, #12A169 0%, ${K.green} 45%, #004B32 100%)`,
            boxShadow: "0 50px 120px rgba(0,0,0,0.55), 0 0 90px rgba(0,199,116,0.45)",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 700, opacity: 0.8 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#fff" }} />
            Tu pedido
          </div>
          <div style={{ position: "absolute", left: 64, right: 64, top: 250 }}>
            {LINES.map((l, i) => {
              const inn = snappy(f, l.at);
              const next = LINES[i + 1];
              const past = next ? interpolate(f, [next.at, next.at + 14], [0, 1], CL) : 0;
              const blurIn = interpolate(inn, [0, 1], [24, 0], CL);
              // Velocidad del cambio de línea -> estiramiento en X
              const stretchV = vel((fr) => snappy(fr, l.at) * 200, f);
              return (
                <MotionBlur
                  key={l.text}
                  vx={stretchV * 3}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: i * 290 - past * 120,
                    transform: `scale(${(0.75 + inn * 0.25) * (1 - past * 0.18)})`,
                    transformOrigin: "0% 50%",
                    opacity: Math.min(1, inn * 1.3) * (1 - past * 0.6),
                    filter: `blur(${blurIn + past * 3}px)`,
                  }}
                >
                  <div style={{ fontSize: 118, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>{l.text}</div>
                </MotionBlur>
              );
            })}
          </div>
        </div>
      </MotionBlur>
    </AbsoluteFill>
  );
};
