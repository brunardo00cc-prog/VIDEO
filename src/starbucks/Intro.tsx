import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CupIcon } from "./Cup";
import { CL, lerp, useSpr, Words } from "./common";
import { fontFamily, G } from "./theme";

const WORD = "STARBUCKS".split("");

export const Wordmark: React.FC<{ delay: number; size?: number; color?: string }> = ({
  delay,
  size = 110,
  color = G.white,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", fontFamily, fontWeight: 800, fontSize: size, color, letterSpacing: size * 0.06 }}>
      {WORD.map((l, i) => {
        const p = interpolate(frame, [delay + i * 2, delay + i * 2 + 14], [0, 1], CL);
        const e = 1 - Math.pow(1 - p, 3);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden" }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - e) * 110}%)` }}>{l}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = lerp(frame, [0, 26], [0, 1]);
  const cup = useSpr(6, 11, 0.9, 140);
  const steam = lerp(frame, [18, 44], [0, 1]);
  const exit = lerp(frame, [80, 100], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${G.accent} 0%, ${G.house} 55%, ${G.deep} 100%)`,
        fontFamily,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* granos flotando */}
      {new Array(14).fill(0).map((_, i) => {
        const x = (i * 337) % 1080;
        const y = ((i * 523) % 1920) - frame * (1.2 + (i % 3) * 0.6);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: ((y % 1920) + 1920) % 1920,
              width: 26 + (i % 4) * 8,
              height: 36 + (i % 4) * 10,
              borderRadius: "50%",
              background: G.gold,
              opacity: 0.12,
              transform: `rotate(${i * 40 + frame}deg)`,
            }}
          />
        );
      })}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${1 + exit * 0.6})`,
          opacity: 1 - exit,
          filter: `blur(${exit * 12}px)`,
        }}
      >
        <div style={{ position: "relative", width: 460, height: 460, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={460} height={460} style={{ position: "absolute" }}>
            <circle cx={230} cy={230} r={210} fill="none" stroke={G.gold} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 230 230)" />
            <circle cx={230} cy={230} r={190} fill="none" stroke={G.white} strokeOpacity={0.15} strokeWidth={2} />
          </svg>
          <div style={{ transform: `scale(${cup}) rotate(${(1 - cup) * -25}deg)`, marginTop: -20 }}>
            <CupIcon size={250} steam={steam} t={frame} />
          </div>
        </div>
        <div style={{ position: "relative", marginTop: 40 }}>
          <Wordmark delay={22} />
        </div>
        <Words
          text="Tu pausa, en camino"
          delay={46}
          style={{ marginTop: 30, fontSize: 46, fontWeight: 400, color: G.light, letterSpacing: 2 }}
        />
      </div>
    </AbsoluteFill>
  );
};
