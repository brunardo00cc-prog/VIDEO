import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, fontFamily } from "./theme";

export const useSpring = (delay = 0, damping = 14, mass = 1) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass } });
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Fondo con formas suaves que flotan
export const Backdrop: React.FC<{
  bg: string;
  blob: string;
  children?: React.ReactNode;
}> = ({ bg, blob, children }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, fontFamily, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: blob,
          opacity: 0.35,
          filter: "blur(120px)",
          left: -300 + Math.sin(t * 0.8) * 80,
          top: -200 + Math.cos(t * 0.6) * 60,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: blob,
          opacity: 0.25,
          filter: "blur(120px)",
          right: -320 + Math.cos(t * 0.7) * 80,
          bottom: -200 + Math.sin(t * 0.9) * 70,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// Texto que entra palabra por palabra
export const WordsUp: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
  highlight?: string[];
  highlightColor?: string;
}> = ({ text, delay = 0, stagger = 4, style, highlight = [], highlightColor = C.terracotta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 0.28em", ...style }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - delay - i * stagger, fps, config: { damping: 13 } });
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.08em" }}>
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${interpolate(s, [0, 1], [110, 0])}%)`,
                opacity: s,
                color: highlight.includes(w) ? highlightColor : undefined,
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

export const Pill: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <div
    style={{
      padding: "18px 34px",
      borderRadius: 999,
      fontSize: 40,
      fontWeight: 700,
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Check: React.FC<{ size: number; color: string; progress: number }> = ({
  size,
  color,
  progress,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M5 12.5 L10 17 L19 7"
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - progress}
    />
  </svg>
);

export const Star: React.FC<{ size: number; fill: number }> = ({ size, fill }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs>
      <linearGradient id={`g${Math.round(fill * 100)}`}>
        <stop offset={`${fill * 100}%`} stopColor="#F2B23A" />
        <stop offset={`${fill * 100}%`} stopColor="#E5D8C6" />
      </linearGradient>
    </defs>
    <path
      d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
      fill={`url(#g${Math.round(fill * 100)})`}
    />
  </svg>
);

export { clamp as CLAMP };
export const lerp = (f: number, a: [number, number], b: [number, number]) =>
  interpolate(f, a, b, clamp);
