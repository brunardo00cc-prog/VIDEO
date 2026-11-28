import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CupIcon } from "./Cup";
import { Wordmark } from "./Intro";
import { CL, lerp, useSpr, Words } from "./common";
import { fontFamily, G } from "./theme";

export const Outro: React.FC<{ rock?: boolean }> = ({ rock = false }) => {
  const frame = useCurrentFrame();
  const fadeIn = rock ? 1 : lerp(frame, [0, 18], [0, 1]);
  const cup = useSpr(4, 12, 0.9, 130);
  const pill = useSpr(44, 14);
  const foot = interpolate(frame, [52, 66], [0, 1], CL);
  const rays = frame * 0.25;

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn,
        background: `radial-gradient(circle at 50% 40%, ${G.green} 0%, ${G.house} 60%, ${G.deep} 100%)`,
        fontFamily,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={1400} height={1400} style={{ position: "absolute", top: 60, opacity: 0.08, transform: `rotate(${rays}deg)` }} viewBox="-700 -700 1400 1400">
        {new Array(24).fill(0).map((_, i) => (
          <path key={i} d="M0 0 L-40 -700 L40 -700 Z" fill={G.white} transform={`rotate(${i * 15})`} />
        ))}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -120 }}>
        <div style={{ transform: `scale(${cup}) translateY(${(1 - cup) * 80}px)` }}>
          <CupIcon size={230} steam={lerp(frame, [10, 34], [0, 1])} t={frame} />
        </div>
        <div style={{ marginTop: 40 }}>
          <Wordmark delay={8} size={104} />
        </div>
        <Words
          text="Hacé una pausa."
          delay={rock ? 30 : 20}
          stagger={5}
          accent={["pausa."]}
          accentColor={G.gold}
          style={{ marginTop: 46, fontSize: 104, fontWeight: 800, color: G.white, letterSpacing: -2 }}
        />
        <div
          style={{
            marginTop: 46,
            padding: "20px 40px",
            borderRadius: 999,
            border: `2px solid ${G.light}55`,
            background: "rgba(255,255,255,0.08)",
            color: G.light,
            fontSize: 38,
            fontWeight: 600,
            transform: `scale(${pill})`,
            opacity: pill,
          }}
        >
          Tu próxima parada, cerca tuyo
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 90,
          color: G.white,
          opacity: foot * 0.6,
          fontSize: 26,
          fontWeight: 400,
          letterSpacing: 1,
        }}
      >
        Spec ad – no oficial · Proyecto de práctica
      </div>
    </AbsoluteFill>
  );
};
