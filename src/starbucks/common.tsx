import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const lerp = (f: number, a: number[], b: number[], easing = ease) =>
  interpolate(f, a, b, { ...CL, easing });

export const useSpr = (delay = 0, damping = 14, mass = 1, stiffness = 120) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass, stiffness } });
};

// Entra palabra por palabra con máscara
export const Words: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
  out?: number; // frame de salida
  style?: React.CSSProperties;
  accent?: string[];
  accentColor?: string;
}> = ({ text, delay = 0, stagger = 4, out, style, accent = [], accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const o = out === undefined ? 0 : interpolate(frame, [out, out + 10], [0, 1], { ...CL, easing: Easing.in(Easing.cubic) });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 0.26em", ...style }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - delay - i * stagger, fps, config: { damping: 15, stiffness: 140 } });
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", padding: "0.04em 0 0.1em" }}>
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${interpolate(s, [0, 1], [115, 0]) - o * 115}%)`,
                color: accent.includes(w) ? accentColor : undefined,
              }}
            >
              {w}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const Check: React.FC<{ size: number; color: string; p: number }> = ({ size, color, p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M5 12.5 L10 17 L19 7"
      fill="none"
      stroke={color}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - p}
    />
  </svg>
);
