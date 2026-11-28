import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Backdrop, lerp, useSpring, WordsUp } from "../common";
import { LogoMark } from "../Logo";
import { C } from "../theme";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const name = useSpring(14, 13);
  const btn = useSpring(70, 11);
  const handle = useSpring(86, 14);
  const ring = lerp(frame, [0, 40], [0, 1]);
  return (
    <Backdrop bg={C.terracotta} blob={C.cream}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 1400 * ring,
            height: 1400 * ring,
            borderRadius: "50%",
            border: "4px solid rgba(246,238,227,0.35)",
            opacity: 1 - ring,
          }}
        />
        <div style={{ background: C.cream, borderRadius: "50%", padding: 14 }}>
          <LogoMark size={300} />
        </div>
        <div
          style={{
            fontSize: 150,
            fontWeight: 800,
            color: C.cream,
            letterSpacing: -4,
            marginTop: 40,
            opacity: name,
            transform: `translateY(${(1 - name) * 60}px)`,
          }}
        >
          Nativa Café
        </div>
        <WordsUp
          text="Pedí. Retirá. Disfrutá."
          delay={34}
          stagger={8}
          style={{ fontSize: 66, fontWeight: 700, color: C.espresso, marginTop: 10 }}
        />
        <div
          style={{
            marginTop: 90,
            padding: "34px 64px",
            borderRadius: 999,
            background: C.espresso,
            color: C.cream,
            fontSize: 48,
            fontWeight: 800,
            transform: `scale(${btn})`,
            boxShadow: "0 24px 50px rgba(42,26,18,0.35)",
          }}
        >
          Descargá la app
        </div>
        <div
          style={{
            marginTop: 50,
            fontSize: 40,
            fontWeight: 700,
            color: C.cream,
            opacity: handle,
          }}
        >
          Tu primer café va por nuestra cuenta
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center", fontSize: 26, color: "rgba(246,238,227,0.7)", fontWeight: 600 }}>
        Marca ficticia creada para demostración
      </div>
    </Backdrop>
  );
};
