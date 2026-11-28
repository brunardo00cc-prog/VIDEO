import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { bouncy, CL, exitP, vel } from "./anim";
import { MotionBlur } from "./MotionBlur";
import { inter, K } from "./theme";

const FS = 66;
const textW = (t: string) => t.length * FS * 0.56 + 96;

// Burbuja estilo iMessage: entra con rebote, se expande al cambiar de frase y sale estirándose
export const ChatBubble: React.FC<{
  from: number; // frame de entrada (local a la escena)
  swapAt: number; // frame en que cambia a la segunda frase
  outAt: number;
  first: string;
  second: string;
  side: "left" | "right";
  color: string;
  top: number;
}> = ({ from, swapAt, outAt, first, second, side, color, top }) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f > outAt + 16) return null;
  const dir = side === "left" ? -1 : 1;
  const xAt = (fr: number) => {
    const inn = bouncy(fr, from);
    const out = exitP(fr, outAt, 14);
    return dir * ((1 - inn) * 500 + out * 1400);
  };
  const x = xAt(f);
  const v = vel(xAt, f);
  const inn = bouncy(f, from);
  const sw = bouncy(f, swapAt);
  const w = interpolate(sw, [0, 1], [textW(first), textW(second)]);
  const t2 = interpolate(f, [swapAt, swapAt + 6], [0, 1], CL);
  const pop = interpolate(sw, [0, 0.5, 1], [1, 1.06, 1]);
  return (
    <AbsoluteFill style={{ fontFamily: inter }}>
      <MotionBlur
        vx={v}
        style={{
          position: "absolute",
          top,
          [side]: 70,
          transform: `translateX(${x}px)`,
          transformOrigin: side === "left" ? "0% 100%" : "100% 100%",
        }}
      >
        <div
          style={{
            position: "relative",
            width: w,
            height: FS * 1.75,
            borderRadius: FS * 0.9,
            background: color,
            transform: `scale(${Math.max(0.01, inn) * pop})`,
            transformOrigin: side === "left" ? "0% 100%" : "100% 100%",
            boxShadow: `0 24px 60px rgba(0,0,0,0.35), 0 0 50px ${color}66`,
            overflow: "visible",
          }}
        >
          <svg
            width={46}
            height={40}
            viewBox="0 0 46 40"
            style={{ position: "absolute", bottom: -2, [side]: -14, transform: side === "right" ? "scaleX(-1)" : undefined }}
          >
            <path d="M46 0 C40 22 26 34 0 40 C22 40 38 36 46 26 Z" fill={color} />
          </svg>
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: FS * 0.9 }}>
            {[first, second].map((t, i) => {
              const o = i === 0 ? 1 - t2 : t2;
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    whiteSpace: "nowrap",
                    color: "#fff",
                    fontSize: FS,
                    fontWeight: 600,
                    letterSpacing: -0.5,
                    opacity: o,
                    filter: `blur(${(1 - o) * 10}px)`,
                    transform: `scale(${0.85 + o * 0.15})`,
                  }}
                >
                  {t}
                </div>
              );
            })}
          </div>
        </div>
      </MotionBlur>
    </AbsoluteFill>
  );
};

// 00:04–00:08 · Secuencia de chat sincronizada al beat (30 frames = 1 golpe)
export const ChatScene: React.FC = () => (
  <>
    <ChatBubble from={0} swapAt={60} outAt={110} first="¿Una pausa?" second="¿Un café ahora?" side="left" color={K.blue} top={760} />
    <ChatBubble from={120} swapAt={180} outAt={224} first="De una," second="Pedilo por la app." side="right" color={K.imsgGreen} top={960} />
  </>
);
