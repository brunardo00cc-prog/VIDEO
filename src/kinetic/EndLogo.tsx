import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CL, snappy } from "./anim";
import { CupMark } from "./CupMark";
import { inter, K, mont } from "./theme";

// 00:14.5–00:15 · Corte rápido al logo + llamada a descargar la app
export const EndLogo: React.FC = () => {
  const f = useCurrentFrame();
  const s = snappy(f, 0);
  const t = interpolate(f, [4, 12], [0, 1], CL);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center", fontFamily: inter }}>
      <div style={{ transform: `scale(${0.8 + s * 0.2})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: K.green,
            boxShadow: "0 0 120px 30px rgba(0,199,116,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CupMark size={150} />
        </div>
        <div style={{ marginTop: 50, fontFamily: mont, fontWeight: 900, fontSize: 104, letterSpacing: 6, color: "#fff" }}>STARBUCKS</div>
        <div
          style={{
            marginTop: 34,
            padding: "22px 44px",
            borderRadius: 999,
            background: "#fff",
            color: "#000",
            fontSize: 40,
            fontWeight: 700,
            opacity: t,
            transform: `translateY(${(1 - t) * 30}px)`,
          }}
        >
          Descargá Starbucks Argentina
        </div>
        <div style={{ marginTop: 30, color: "rgba(255,255,255,0.5)", fontSize: 26, opacity: t }}>Spec ad – no oficial · Proyecto de práctica</div>
      </div>
    </AbsoluteFill>
  );
};
