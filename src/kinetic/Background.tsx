import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CL } from "./anim";

// Fondo de video (placeholder: reemplazá bg-pour.mp4 / bg-hand.mp4 por tu propio material)
export const T = { order: 120, chat: 240, impact: 480, lyrics: 540, clean: 780, end: 870 };

const look = (f: number) => {
  // blur (px), oscurecido (0..1), b/n (0..1), contraste
  const keys = [T.order, T.order + 14, T.impact - 1, T.impact, T.lyrics - 1, T.lyrics, T.lyrics + 14, T.clean - 16, T.clean + 6];
  const blur = interpolate(f, keys, [40, 16, 16, 0, 0, 30, 22, 22, 0], CL);
  const dark = interpolate(f, keys, [1, 0.45, 0.45, 0.25, 0.25, 0.55, 0.5, 0.5, 0.05], CL);
  const gray = f >= T.impact && f < T.lyrics ? 1 : 0;
  const contrast = gray ? 1.9 : 1;
  return { blur, dark, gray, contrast };
};

export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const { blur, dark, gray, contrast } = look(f);
  const filter = `blur(${blur.toFixed(1)}px) grayscale(${gray}) contrast(${contrast}) ${gray ? "brightness(0.75)" : ""}`;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter, transform: "scale(1.08)" }}>
        <Sequence from={T.order} durationInFrames={T.clean - T.order}>
          <OffthreadVideo src={staticFile("kinetic/bg-pour.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        <Sequence from={T.clean} durationInFrames={T.end - T.clean}>
          <OffthreadVideo src={staticFile("kinetic/bg-hand.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} />
    </AbsoluteFill>
  );
};
