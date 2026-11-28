import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./theme";

// Marca ficticia: "Nativa Café" — taza con una hoja que sale del vapor
export const LogoMark: React.FC<{ size: number; delay?: number }> = ({
  size,
  delay = 0,
}) => {
  const frame = useCurrentFrame() - delay;
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [0, 30], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leaf = spring({ frame: frame - 18, fps, config: { damping: 12 } });
  const pop = spring({ frame, fps, config: { damping: 14 } });
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ transform: `scale(${0.6 + 0.4 * pop})` }}
    >
      <circle cx={100} cy={100} r={96} fill={C.terracotta} />
      {/* taza */}
      <path
        d="M52 92 h82 v20 a41 41 0 0 1 -82 0 z"
        fill="none"
        stroke={C.cream}
        strokeWidth={9}
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={draw}
      />
      <path
        d="M134 98 h8 a13 13 0 0 1 0 26 h-10"
        fill="none"
        stroke={C.cream}
        strokeWidth={9}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={draw}
      />
      <path
        d="M60 160 h66"
        stroke={C.cream}
        strokeWidth={9}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={draw}
      />
      {/* hoja / vapor */}
      <g
        style={{
          transform: `translate(93px, 80px) scale(${leaf}) rotate(${
            (1 - leaf) * -40
          }deg)`,
          transformOrigin: "0 0",
        }}
      >
        <path
          d="M0 0 C -22 -12 -20 -44 6 -52 C 22 -34 18 -8 0 0 Z"
          fill={C.cream}
        />
        <path d="M0 0 C 2 -18 4 -32 6 -48" stroke={C.terracotta} strokeWidth={3} fill="none" />
      </g>
    </svg>
  );
};
