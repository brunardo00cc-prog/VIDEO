import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Backdrop, lerp, useSpring } from "../common";
import { LogoMark } from "../Logo";
import { C } from "../theme";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const name = "Nativa";
  const tag = useSpring(34);
  return (
    <Backdrop bg={C.cream} blob={C.terracotta}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 40 }}>
        <div style={{ transform: `translateY(${lerp(frame, [0, 90], [20, -20])}px)` }}>
          <LogoMark size={340} />
        </div>
        <div style={{ display: "flex", fontSize: 190, fontWeight: 800, color: C.espresso, letterSpacing: -6 }}>
          {name.split("").map((ch, i) => (
            <Letter key={i} ch={ch} delay={12 + i * 3} />
          ))}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: 14,
            color: C.coffee,
            opacity: tag,
            transform: `translateY(${(1 - tag) * 30}px)`,
            marginTop: -30,
          }}
        >
          CAFÉ DE ESPECIALIDAD
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};

const Letter: React.FC<{ ch: string; delay: number }> = ({ ch, delay }) => {
  const s = useSpring(delay, 12);
  return (
    <span style={{ display: "inline-block", overflow: "hidden" }}>
      <span style={{ display: "inline-block", transform: `translateY(${(1 - s) * 105}%) rotate(${(1 - s) * 12}deg)` }}>
        {ch}
      </span>
    </span>
  );
};
