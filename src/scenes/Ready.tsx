import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Backdrop, Check, lerp, useSpring, WordsUp } from "../common";
import { C } from "../theme";

const STEPS = ["Pedido recibido", "Preparando tu Latte", "Listo para retirar"];

export const Ready: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = lerp(frame, [20, 95], [0, 1]);
  const notif = useSpring(100, 13);
  const stepAt = [10, 40, 96];
  const burst = lerp(frame, [96, 126], [0, 1]);

  return (
    <Backdrop bg={C.espresso} blob={C.terracotta}>
      {/* notificación */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 80 }}>
        <div
          style={{
            width: 940,
            padding: "30px 36px",
            borderRadius: 44,
            background: "rgba(246,238,227,0.96)",
            display: "flex",
            alignItems: "center",
            gap: 28,
            transform: `translateY(${(1 - notif) * -320}px)`,
            boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
            color: C.espresso,
          }}
        >
          <div style={{ width: 96, height: 96, borderRadius: 26, background: C.terracotta, color: C.cream, fontSize: 56, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>N</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.coffee }}>NATIVA · ahora</div>
            <div style={{ fontSize: 38, fontWeight: 800 }}>¡Tu Latte está listo!</div>
            <div style={{ fontSize: 28, color: C.coffee }}>Retiralo en la barra, sin fila.</div>
          </div>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 420 }}>
        {/* taza llenándose */}
        <div style={{ position: "relative", width: 420, height: 420 }}>
          {[...Array(10)].map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const d = 180 + burst * 160;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 210 + Math.cos(a) * d - 14,
                  top: 230 + Math.sin(a) * d - 14,
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  background: i % 2 ? C.terracotta : C.sage,
                  opacity: burst > 0 && burst < 1 ? 1 - burst : 0,
                  transform: `scale(${1 - burst * 0.5})`,
                }}
              />
            );
          })}
          <svg width={420} height={420} viewBox="0 0 200 200">
            <defs>
              <clipPath id="cup">
                <path d="M40 60 h110 l-12 92 a18 18 0 0 1 -18 16 h-50 a18 18 0 0 1 -18 -16 z" />
              </clipPath>
            </defs>
            <path d="M40 60 h110 l-12 92 a18 18 0 0 1 -18 16 h-50 a18 18 0 0 1 -18 -16 z" fill="rgba(246,238,227,0.12)" />
            <g clipPath="url(#cup)">
              <rect x={0} y={170 - fill * 112} width={200} height={200} fill={C.terracotta} />
              <path
                d={`M0 ${170 - fill * 112} q 25 ${-8 + Math.sin(frame / 5) * 4} 50 0 t 50 0 t 50 0 t 50 0 v 12 h -200 z`}
                fill={C.cream}
                opacity={fill > 0.6 ? 0.9 : 0}
              />
            </g>
            <path d="M40 60 h110 l-12 92 a18 18 0 0 1 -18 16 h-50 a18 18 0 0 1 -18 -16 z" fill="none" stroke={C.cream} strokeWidth={6} />
            <path d="M148 80 h10 a18 18 0 0 1 0 36 h-14" fill="none" stroke={C.cream} strokeWidth={6} strokeLinecap="round" />
            {[70, 95, 120].map((x, i) => (
              <path
                key={x}
                d={`M${x} 48 q -8 -10 0 -20 t 0 -20`}
                fill="none"
                stroke={C.cream}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={fill > 0.8 ? 0.6 + Math.sin(frame / 6 + i) * 0.3 : 0}
                transform={`translate(0 ${Math.sin(frame / 8 + i) * 3})`}
              />
            ))}
          </svg>
        </div>

        {/* pasos */}
        <div style={{ marginTop: 70, width: 820, display: "flex", flexDirection: "column", gap: 0 }}>
          {STEPS.map((s, i) => {
            const p = lerp(frame, [stepAt[i], stepAt[i] + 14], [0, 1]);
            const appear = lerp(frame, [i * 8, i * 8 + 16], [0, 1]);
            const last = i === STEPS.length - 1;
            return (
              <div key={s} style={{ display: "flex", gap: 34, opacity: appear, transform: `translateX(${(1 - appear) * 60}px)` }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 42,
                      background: p > 0 ? (last ? C.sage : C.terracotta) : "rgba(246,238,227,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${1 + Math.sin(p * Math.PI) * 0.2})`,
                    }}
                  >
                    <Check size={52} color={C.white} progress={p} />
                  </div>
                  {!last && (
                    <div style={{ width: 8, height: 70, background: "rgba(246,238,227,0.15)", position: "relative" }}>
                      <div style={{ width: "100%", height: `${lerp(frame, [stepAt[i] + 10, stepAt[i + 1]], [0, 100])}%`, background: C.terracotta }} />
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 50, fontWeight: 800, color: p > 0 ? C.cream : "rgba(246,238,227,0.4)", paddingTop: 12 }}>{s}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", bottom: 120, width: "100%" }}>
          <WordsUp
            text="Llegás, lo retirás, seguís."
            delay={110}
            style={{ fontSize: 60, fontWeight: 800, color: C.cream }}
            highlight={["seguís."]}
          />
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
};
