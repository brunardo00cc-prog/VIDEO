import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Backdrop, lerp, WordsUp } from "../common";
import { C } from "../theme";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = lerp(frame, [28, 44], [0, 1]);
  const scale = lerp(frame, [0, 90], [1, 1.06]);
  return (
    <Backdrop bg={C.espresso} blob={C.coffee}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90 }}>
        <div style={{ transform: `scale(${scale})`, textAlign: "center" }}>
          <WordsUp
            text="¿Otra vez"
            style={{ fontSize: 120, fontWeight: 800, color: C.cream, lineHeight: 1.05 }}
          />
          <WordsUp
            text="haciendo fila?"
            delay={8}
            style={{ fontSize: 120, fontWeight: 800, color: C.cream, lineHeight: 1.05 }}
          />
          <div style={{ position: "relative", display: "inline-block", marginTop: 60 }}>
            <div
              style={{
                position: "absolute",
                left: -20,
                right: -20,
                top: "12%",
                bottom: "4%",
                background: C.terracotta,
                borderRadius: 18,
                transform: `scaleX(${sweep})`,
                transformOrigin: "left",
              }}
            />
            <WordsUp
              text="Saltéala."
              delay={24}
              style={{ fontSize: 150, fontWeight: 800, color: C.cream, position: "relative" }}
            />
          </div>
          <WordsUp
            text="Pedí desde la app y retirá al llegar."
            delay={48}
            stagger={2}
            style={{ fontSize: 50, fontWeight: 600, color: C.creamDark, marginTop: 60, opacity: 0.9 }}
          />
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
