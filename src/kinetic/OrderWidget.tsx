import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { bouncy, CL, exitP, vel } from "./anim";
import { CupMark } from "./CupMark";
import { MotionBlur } from "./MotionBlur";
import { inter, K } from "./theme";

// 00:02–00:04 · Widget de vidrio esmerilado con el pedido activo
const xAt = (f: number) => {
  const inn = bouncy(f, 4);
  const out = exitP(f, 104, 14);
  return (1 - inn) * 1100 - out * 1500;
};

export const OrderWidget: React.FC = () => {
  const f = useCurrentFrame();
  const x = xAt(f);
  const v = vel(xAt, f);
  const prog = interpolate(f, [20, 116], [0.18, 0.86], CL);
  const playing = Math.floor(f / 30) % 2 === 0; // alterna play/pausa en el beat
  const iconPop = 1 + Math.max(0, 1 - (f % 30) / 8) * 0.18;
  const mm = Math.floor((prog * 240) / 60);
  const ss = Math.floor((prog * 240) % 60).toString().padStart(2, "0");
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: inter }}>
      <MotionBlur vx={v} style={{ transform: `translateX(${x}px)` }}>
        <div
          style={{
            width: 900,
            borderRadius: 64,
            padding: "48px 52px",
            background: "rgba(255,255,255,0.16)",
            backdropFilter: "blur(40px) saturate(170%)",
            border: "2px solid rgba(255,255,255,0.28)",
            boxShadow: "0 40px 90px rgba(0,0,0,0.45), 0 0 60px rgba(0,199,116,0.25)",
            color: "#fff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: 40,
                background: `linear-gradient(160deg, ${K.green}, #00422C)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 40px rgba(0,199,116,0.55)",
                flexShrink: 0,
              }}
            >
              <CupMark size={120} sleeve="#00422C" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.75 }}>Preparando tu</div>
              <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.08, marginTop: 4 }}>Iced Caramel Macchiato</div>
              <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.75, marginTop: 8 }}>Sucursal Palermo</div>
            </div>
          </div>
          <div style={{ marginTop: 44, height: 14, borderRadius: 7, background: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 7, background: "#fff", boxShadow: "0 0 18px rgba(255,255,255,0.8)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 26, fontWeight: 600, opacity: 0.7 }}>
            <span>{`${mm}:${ss}`}</span>
            <span>-{`${3 - mm}:${(59 - Number(ss)).toString().padStart(2, "0")}`}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 90, marginTop: 18 }}>
            <svg width={54} height={54} viewBox="0 0 24 24"><path d="M11 6 L3 12 L11 18 Z M20 6 L12 12 L20 18 Z" fill="#fff" /></svg>
            <div style={{ transform: `scale(${iconPop})`, width: 90, height: 90, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {playing ? (
                <svg width={80} height={80} viewBox="0 0 24 24"><rect x={6} y={4} width={4} height={16} rx={1.2} fill="#fff" /><rect x={14} y={4} width={4} height={16} rx={1.2} fill="#fff" /></svg>
              ) : (
                <svg width={80} height={80} viewBox="0 0 24 24"><path d="M7 4 L20 12 L7 20 Z" fill="#fff" /></svg>
              )}
            </div>
            <svg width={54} height={54} viewBox="0 0 24 24"><path d="M13 6 L21 12 L13 18 Z M4 6 L12 12 L4 18 Z" fill="#fff" /></svg>
          </div>
        </div>
      </MotionBlur>
    </AbsoluteFill>
  );
};
