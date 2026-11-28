import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CupIcon } from "./Cup";
import { Check, CL, lerp, Words } from "./common";
import { STOPS } from "./route";
import { BeatCtx, usePal } from "./pal";
import { useContext } from "react";
import { G, handFamily } from "./theme";

// En la versión rock, las entradas caen justo en el beat
const useSnap = () => {
  const b = useContext(BeatCtx);
  return (f: number) => (b.on ? Math.round((f - b.offset) / b.period) * b.period + b.offset : f);
};

const useCard = (inAt: number, outAt: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - inAt, fps, config: { damping: 13, stiffness: 130 } });
  const o = interpolate(f, [outAt, outAt + 10], [0, 1], CL);
  return { s, o, float: Math.sin((f - inAt) / 18) * 8 };
};

const Card: React.FC<{
  inAt: number;
  outAt: number;
  x: number;
  y: number;
  width?: number;
  from?: "left" | "right";
  children: React.ReactNode;
  dark?: boolean;
}> = ({ inAt: in0, outAt, x, y, width = 560, from = "left", children, dark }) => {
  const M = usePal();
  const inAt = useSnap()(in0);
  const { s, o, float } = useCard(inAt, outAt);
  const blur = M.night ? Math.max(0, (1 - s) * 18) : 0;
  if (s <= 0.001 || o >= 1) return null;
  const dx = (from === "left" ? -1 : 1) * (1 - s) * 160;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        padding: "30px 36px",
        boxSizing: "border-box",
        borderRadius: 38,
        background: M.night ? (dark ? "rgba(0,112,74,0.92)" : M.card) : dark ? "rgba(30,57,50,0.94)" : "rgba(255,255,255,0.95)",
        color: M.night ? G.white : dark ? G.white : G.ink,
        border: M.night ? `2px solid ${M.cardBorder}` : undefined,
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
        boxShadow: M.night
          ? "0 30px 70px rgba(0,0,0,0.55), 0 0 40px rgba(0,178,106,0.25)"
          : "0 34px 70px rgba(19,37,31,0.28), 0 4px 0 rgba(255,255,255,0.6) inset",
        transform: `translate(${dx}px, ${float - o * 60}px) scale(${0.7 + s * 0.3}) perspective(900px) rotateY(${(1 - s) * (from === "left" ? 25 : -25)}deg)`,
        opacity: Math.min(1, s * 1.5) * (1 - o),
      }}
    >
      {children}
    </div>
  );
};

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = G.gold }) => (
  <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 4, color }}>{children}</div>
);

const Chip: React.FC<{ children: React.ReactNode; on?: number }> = ({ children, on = 1 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "10px 20px",
      borderRadius: 999,
      background: on > 0.5 ? G.green : G.light,
      color: on > 0.5 ? G.white : G.house,
      fontSize: 28,
      fontWeight: 600,
      transform: `scale(${0.9 + on * 0.1})`,
    }}
  >
    {children}
  </div>
);

const Headline: React.FC<{ text: string; inAt: number; outAt: number; accent?: string[] }> = ({ text, inAt: in0, outAt, accent }) => {
  const f = useCurrentFrame();
  const M = usePal();
  const inAt = useSnap()(in0);
  if (f < inAt - 2 || f > outAt + 14) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
      <Words
        text={text}
        delay={inAt}
        out={outAt}
        accent={accent}
        accentColor={M.night ? M.route : G.green}
        style={{
          fontSize: 92,
          fontWeight: 800,
          color: M.text,
          letterSpacing: -2.5,
          width: 960,
          lineHeight: 1.05,
          textShadow: M.night ? "0 0 30px rgba(0,178,106,0.35), 0 6px 24px rgba(0,0,0,0.6)" : undefined,
        }}
      />
    </AbsoluteFill>
  );
};

const MountainIcon = () => (
  <svg width={70} height={70} viewBox="0 0 70 70">
    <circle cx={35} cy={35} r={35} fill={G.light} />
    <path d="M12 50 L28 24 L37 37 L44 29 L58 50 Z" fill={G.green} />
  </svg>
);

const NavSign: React.FC<{ w: number; p: number }> = ({ w, p }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: w - 424, fps, config: { damping: 12, stiffness: 120 } });
  if (w < 422) return null;
  const k = Math.max(0, (1 - p) / (1 - STOPS.city - 0.012));
  const meters = Math.round((k * 450) / 10) * 10;
  const arrived = p > 0.998;
  const arr = interpolate(w, [488, 498], [0, 1], CL);
  return (
    <div style={{ position: "absolute", top: 120, left: 60, width: 960, perspective: 1200 }}>
      <div
        style={{
          transformOrigin: "50% 0%",
          transform: `rotateX(${(1 - s) * -95}deg)`,
          borderRadius: 40,
          background: `linear-gradient(180deg, ${G.green}, #005C3C)`,
          boxShadow: "0 30px 70px rgba(19,37,31,0.4), inset 0 0 0 6px rgba(255,255,255,0.9)",
          padding: "34px 40px",
          display: "flex",
          alignItems: "center",
          gap: 34,
          color: G.white,
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 30,
            background: G.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {arrived ? (
            <Check size={110} color={G.green} p={arr} />
          ) : (
            <svg width={100} height={100} viewBox="0 0 24 24" style={{ transform: `rotate(${interpolate(w, [424, 460], [-40, 0], CL)}deg)` }}>
              <path d="M12 3 L19 11 H14.5 V21 H9.5 V11 H5 Z" fill={G.green} />
            </svg>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 32, fontWeight: 600, opacity: 0.85 }}>{arrived ? "Llegaste a" : "Próxima parada"}</div>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: 1, lineHeight: 1.05 }}>Starbucks</div>
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            background: "rgba(0,0,0,0.18)",
            borderRadius: 24,
            padding: "14px 22px",
            minWidth: 170,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {arrived ? "0 m" : `${meters} m`}
        </div>
      </div>
      <div
        style={{
          margin: "0 auto",
          width: 520,
          marginTop: -2,
          padding: "16px 0",
          borderRadius: "0 0 26px 26px",
          background: G.house,
          color: G.light,
          textAlign: "center",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: 2,
          opacity: s,
          transform: `translateY(${(1 - s) * -40}px)`,
        }}
      >
        AV. DE LA PAUSA
      </div>
    </div>
  );
};

const Eta: React.FC<{ w: number }> = ({ w }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: w - 446, fps, config: { damping: 14 } });
  if (w < 444) return null;
  const arrived = w > 492;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 150,
        left: 90,
        right: 90,
        borderRadius: 999,
        background: "rgba(255,255,255,0.96)",
        boxShadow: "0 30px 60px rgba(19,37,31,0.25)",
        padding: "26px 34px",
        display: "flex",
        alignItems: "center",
        gap: 24,
        transform: `translateY(${(1 - s) * 260}px)`,
        color: G.house,
      }}
    >
      <div style={{ width: 70, height: 70, borderRadius: 35, background: G.green, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={40} height={40} viewBox="0 0 24 24">
          <circle cx={12} cy={12} r={9} fill="none" stroke={G.white} strokeWidth={2.5} />
          <path d="M12 7 V12 L15.5 14" stroke={G.white} strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{arrived ? "Tu pedido te espera" : "Llegás en 2 min"}</div>
      <div style={{ marginLeft: "auto", fontSize: 30, fontWeight: 600, color: G.green }}>{arrived ? "Listo ✓" : "En camino"}</div>
    </div>
  );
};

export const Overlays: React.FC<{ w: number; p: number }> = ({ w, p }) => {
  const roastLevel = lerp(w, [196, 236], [0, 0.5]);
  const temp = Math.round(lerp(w, [190, 240], [24, 210]));
  const name = lerp(w, [306, 330], [0, 1]);
  const bigCup = spring({ frame: w - 296, fps: 30, config: { damping: 13 } });
  const bigCupOut = interpolate(w, [410, 422], [0, 1], CL);
  const opt = (at: number) => interpolate(w, [at, at + 6], [0, 1], CL);
  const dim = interpolate(w, [292, 306, 410, 424], [0, 1, 1, 0], CL);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(19,37,31,${0.28 * dim})` }} />

      <Headline text="Cada taza empieza lejos" inAt={14} outAt={162} accent={["lejos"]} />
      <Headline text="Tostado con cuidado" inAt={174} outAt={282} accent={["cuidado"]} />

      {/* ORIGEN */}
      <Card inAt={58} outAt={160} x={70} y={1330}>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <MountainIcon />
          <div>
            <Label>ORIGEN</Label>
            <div style={{ fontSize: 44, fontWeight: 800, marginTop: 4 }}>Finca de altura</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
          <Chip>1.200 m</Chip>
          <Chip>100% Arábica</Chip>
        </div>
      </Card>
      <Card inAt={84} outAt={156} x={600} y={1010} width={400} from="right" dark>
        <Label color={G.light}>COSECHA</Label>
        <div style={{ fontSize: 38, fontWeight: 800, marginTop: 6 }}>Grano a grano, a mano</div>
      </Card>

      {/* TOSTADO */}
      <Card inAt={184} outAt={282} x={70} y={1350} width={640}>
        <Label>PERFIL DE TUESTE</Label>
        <div style={{ position: "relative", height: 26, borderRadius: 13, marginTop: 26, background: "linear-gradient(90deg, #E8C99A, #A0673F, #3B2418)" }}>
          <div
            style={{
              position: "absolute",
              top: -12,
              left: `calc(${roastLevel * 100}% - 25px)`,
              width: 50,
              height: 50,
              borderRadius: 25,
              background: G.white,
              boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
              border: `6px solid ${G.green}`,
              boxSizing: "border-box",
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, fontSize: 28, fontWeight: 600 }}>
          <span style={{ opacity: 0.5 }}>Rubio</span>
          <span style={{ color: G.green, fontWeight: 800 }}>Medio</span>
          <span style={{ opacity: 0.5 }}>Intenso</span>
        </div>
      </Card>
      <Card inAt={198} outAt={278} x={700} y={1040} width={300} from="right" dark>
        <Label color={G.light}>TEMP.</Label>
        <div style={{ fontSize: 76, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{temp}°C</div>
      </Card>

      {/* PERSONALIZACIÓN */}
      {w > 290 && bigCupOut < 1 ? (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
          <Words
            text="Hecho para vos"
            delay={298}
            out={408}
            accent={["vos"]}
            accentColor={G.gold}
            style={{ fontSize: 96, fontWeight: 800, color: G.white, letterSpacing: -2.5 }}
          />
          <div
            style={{
              position: "absolute",
              right: 40,
              top: 520,
              transform: `scale(${bigCup * (1 - bigCupOut)}) rotate(${Math.sin(w / 25) * 3}deg)`,
              filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.35))",
            }}
          >
            <CupIcon size={430} name="Sofi" nameProgress={name} handFamily={handFamily} t={w} />
          </div>
        </AbsoluteFill>
      ) : null}
      <Card inAt={300} outAt={410} x={60} y={640} width={520}>
        <Label>TU NOMBRE</Label>
        <div style={{ fontFamily: handFamily, fontSize: 84, fontWeight: 700, color: G.green, lineHeight: 1 }}>
          <span style={{ display: "inline-block", clipPath: `inset(0 ${(1 - name) * 100}% 0 0)` }}>Sofi</span>
        </div>
      </Card>
      <Card inAt={336} outAt={412} x={60} y={900} width={520}>
        <Label>TU BEBIDA</Label>
        <div style={{ fontSize: 44, fontWeight: 800, marginTop: 6, lineHeight: 1.1 }}>Caramel Macchiato</div>
        <div style={{ fontSize: 30, fontWeight: 600, opacity: 0.6, marginTop: 6 }}>Grande · Caliente</div>
      </Card>
      <Card inAt={370} outAt={414} x={60} y={1190} width={620}>
        <Label>A TU MANERA</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
          {[
            ["Leche de avena", 378],
            ["+1 shot", 386],
            ["Extra caramelo", 394],
          ].map(([t, at]) => (
            <Chip key={t as string} on={opt(at as number)}>
              <Check size={26} color={G.white} p={opt(at as number)} />
              {t}
            </Chip>
          ))}
        </div>
      </Card>

      <NavSign w={w} p={p} />
      <Eta w={w} />
    </AbsoluteFill>
  );
};
