import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop, lerp, Star, useSpring, WordsUp } from "../common";
import { C } from "../theme";

const BARS = [
  { label: "Fila", v: 1, color: "#C9B9A4" },
  { label: "Nativa", v: 0.22, color: C.terracotta },
];

export const Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useSpring(6, 15);
  const card2 = useSpring(40, 15);
  const badge = useSpring(78, 10);
  const rating = lerp(frame, [14, 50], [0, 4.9]);
  const float = Math.sin(frame / 18) * 10;

  return (
    <Backdrop bg={C.cream} blob={C.sage}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
        <WordsUp
          text="Más rápido que nunca"
          style={{ fontSize: 92, fontWeight: 800, color: C.espresso, width: 860, lineHeight: 1.05 }}
          highlight={["rápido"]}
          highlightColor={C.sage}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 520, perspective: 1800 }}>
        {/* tarjeta del local */}
        <div
          style={{
            width: 860,
            borderRadius: 48,
            background: C.white,
            padding: 48,
            boxShadow: "0 40px 90px rgba(42,26,18,0.18)",
            transform: `translateY(${(1 - card) * 400 + float}px) rotateX(${(1 - card) * 40}deg) rotateZ(-2deg)`,
            opacity: card,
            color: C.espresso,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <div style={{ width: 110, height: 110, borderRadius: 30, background: C.terracotta, display: "flex", alignItems: "center", justifyContent: "center", color: C.cream, fontSize: 60, fontWeight: 800 }}>N</div>
            <div>
              <div style={{ fontSize: 46, fontWeight: 800 }}>Nativa Café</div>
              <div style={{ fontSize: 28, color: C.coffee }}>Tostadores de barrio · Abierto ahora</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 34 }}>
            <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>{rating.toFixed(1)}</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={64} fill={Math.max(0, Math.min(1, (rating - i) / 1)) * (i === 4 ? 0.9 : 1)} />
              ))}
            </div>
          </div>
          <div style={{ fontSize: 28, color: C.coffee }}>
            {Math.round(lerp(frame, [14, 50], [0, 12480])).toLocaleString("es-AR")} reseñas
          </div>
        </div>

        {/* tarjeta de tiempo de espera */}
        <div
          style={{
            width: 860,
            marginTop: 50,
            borderRadius: 48,
            background: C.espresso,
            padding: 48,
            color: C.cream,
            transform: `translateY(${(1 - card2) * 400 - float * 0.6}px) rotateZ(1.5deg)`,
            opacity: card2,
            position: "relative",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 3, color: C.creamDark }}>TIEMPO DE ESPERA</div>
          <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 26 }}>
            {BARS.map((b, i) => {
              const g = lerp(frame, [52 + i * 10, 82 + i * 10], [0, b.v]);
              const mins = i === 0 ? 18 : 4;
              return (
                <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <div style={{ width: 150, fontSize: 32, fontWeight: 700 }}>{b.label}</div>
                  <div style={{ flex: 1, height: 62, borderRadius: 20, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                    <div style={{ width: `${g * 100}%`, height: "100%", borderRadius: 20, background: b.color }} />
                  </div>
                  <div style={{ width: 130, fontSize: 36, fontWeight: 800, textAlign: "right" }}>
                    {Math.round(interpolate(g, [0, b.v], [0, mins]))} min
                  </div>
                </div>
              );
            })}
          </div>
          {/* insignia de puntos */}
          <div
            style={{
              position: "absolute",
              right: -30,
              top: -70,
              background: C.sage,
              color: C.white,
              padding: "22px 34px",
              borderRadius: 999,
              fontSize: 38,
              fontWeight: 800,
              transform: `scale(${badge}) rotate(${(1 - badge) * 30 + 6}deg)`,
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
            }}
          >
            +120 granos
          </div>
        </div>
        <div style={{ marginTop: 60, fontSize: 40, fontWeight: 600, color: C.coffee, opacity: badge }}>
          Sumá granos y canjealos por cafés gratis
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
