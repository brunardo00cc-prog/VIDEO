import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CupIcon } from "./Cup";
import { CL, lerp } from "./common";
import { BeatCtx, beatPulse, usePal } from "./pal";
import { useContext } from "react";
import { Overlays } from "./Overlays";
import { CTRL_PTS, LEN, PATH_D, PLANE_H, PLANE_W, pointAt, STOP_IDX, STOPS } from "./route";
import { fontFamily, G } from "./theme";

export type Cam = { s: number; rx: number; rz: number; fx: number; fy: number };

// Progreso del recorrido según el frame local de la escena
export const progressAt = (w: number) => {
  if (w < 110) return lerp(w, [0, 110], [0, 0.02]);
  if (w < 175) return lerp(w, [110, 175], [0.02, STOPS.roast]);
  if (w < 232) return STOPS.roast;
  if (w < 292) return lerp(w, [232, 292], [STOPS.roast, STOPS.city]);
  if (w < 420) return STOPS.city + lerp(w, [292, 420], [0, 0.012]);
  return lerp(w, [420, 488], [STOPS.city + 0.012, 1]);
};

const camAt = (w: number): Cam => {
  const p = progressAt(w);
  const look = pointAt(Math.min(1, p + 0.015));
  const s =
    w < 300
      ? lerp(w, [0, 70], [0.72, 1])
      : w < 430
        ? lerp(w, [292, 320], [1, 0.82])
        : lerp(w, [420, 470, 500, 578], [0.82, 1, 1, 1.45]);
  const rx = w < 470 ? lerp(w, [0, 70], [38, 56]) : lerp(w, [490, 578], [56, 48]);
  const rz = interpolate(w, [0, 150, 290, 420, 500, 578], [-14, 7, -8, 5, 0, -3], CL);
  return { s, rx, rz, fx: look.x, fy: look.y };
};

const PERSP = 2200;
const ORIGIN_Y = 1920 * 0.35;
const FOCUS_Y = 1250;
// Proyecta un punto del plano a pantalla (misma matemática que el CSS 3D del mapa)
const project = (cam: Cam, X: number, Y: number) => {
  const x = X - cam.fx;
  const y = Y - cam.fy;
  const rz = (cam.rz * Math.PI) / 180;
  const rx = (cam.rx * Math.PI) / 180;
  const x1 = x * Math.cos(rz) - y * Math.sin(rz);
  const y1 = x * Math.sin(rz) + y * Math.cos(rz);
  const y2 = y1 * Math.cos(rx) * cam.s;
  const z2 = y1 * Math.sin(rx) * cam.s;
  const den = PERSP - z2;
  if (den < 300) return null;
  const k = PERSP / den;
  return { sx: 540 + x1 * cam.s * k, sy: ORIGIN_Y + (FOCUS_Y + y2 - ORIGIN_Y) * k, scale: cam.s * k, z: z2 };
};

type BB = { key: string; x: number; y: number; lift?: number; node: React.ReactNode };

const Billboards: React.FC<{ cam: Cam; items: BB[] }> = ({ cam, items }) => {
  const placed = items
    .map((it) => ({ it, pr: project(cam, it.x, it.y) }))
    .filter((e) => e.pr && e.pr.sy > -400 && e.pr.sy < 2600 && e.pr.sx > -500 && e.pr.sx < 1580)
    .sort((a, b) => a.pr!.z - b.pr!.z);
  return (
    <AbsoluteFill>
      {placed.map(({ it, pr }) => (
        <div
          key={it.key}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${pr!.sx}px, ${pr!.sy}px) scale(${pr!.scale})`,
            transformOrigin: "0 0",
          }}
        >
          <div style={{ position: "absolute", bottom: it.lift ?? 0, left: 0, transform: "translateX(-50%)" }}>{it.node}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- elementos del mapa ----------
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const nearRoute = (x: number, y: number, r: number) => {
  for (let i = 0; i < 200; i++) {
    const p = pointAt(i / 199);
    if (Math.hypot(p.x - x, p.y - y) < r) return true;
  }
  return false;
};

const BUILDINGS = (() => {
  const out: { x: number; y: number; w: number; h: number; c: number; i: number }[] = [];
  let i = 0;
  for (let gy = 520; gy < 2080; gy += 190) {
    for (let gx = 120; gx < 1720; gx += 190) {
      i++;
      if (rnd(i) < 0.45) continue;
      const x = gx + 75;
      const y = gy + 120;
      if (nearRoute(x, y, 170)) continue;
      if (Math.hypot(x - 900, y - 640) < 260) continue;
      out.push({ x, y, w: 90 + rnd(i + 5) * 60, h: 110 + rnd(i + 9) * 230, c: i % 4, i });
    }
  }
  return out;
})();

const TREES = (() => {
  const out: { x: number; y: number; s: number }[] = [];
  for (let i = 0; i < 46; i++) {
    const x = 80 + rnd(i * 3) * 1640;
    const y = 2700 + rnd(i * 7) * 1150;
    if (nearRoute(x, y, 110)) continue;
    out.push({ x, y, s: 0.7 + rnd(i * 11) * 0.6 });
  }
  return out;
})();

const Building: React.FC<{ w: number; h: number; c: number; i: number }> = ({ w, h, c: ci, i }) => {
  const M = usePal();
  const c = M.buildings[ci];
  const rows = Math.floor((h - 30) / 34);
  return (
    <div
      style={{
        width: w,
        height: h,
        background: `linear-gradient(90deg, ${c} 0%, ${c} 62%, ${M.side[0]} 62%, ${M.side[1]} 100%)`,
        borderRadius: "10px 10px 4px 4px",
        boxShadow: "0 0 0 2px rgba(30,57,50,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        padding: "18px 0 0 14px",
        boxSizing: "border-box",
      }}
    >
      {new Array(rows).fill(0).map((_, r) => (
        <div key={r} style={{ display: "flex", gap: 10 }}>
          {[0, 1].map((k) => (
            <div
              key={k}
              style={{
                width: (w * 0.62 - 38) / 2,
                height: 18,
                borderRadius: 4,
                background: rnd(i * 13 + r * 3 + k) > M.winLit ? (M.night ? "#F7C873" : G.gold) : M.winOff,
                boxShadow: M.night && rnd(i * 13 + r * 3 + k) > M.winLit ? "0 0 14px rgba(247,200,115,0.8)" : undefined,
                opacity: 0.75,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const Tree: React.FC<{ s: number }> = ({ s }) => (
  <svg width={70 * s} height={110 * s} viewBox="0 0 70 110">
    <rect x={31} y={62} width={8} height={46} rx={3} fill="#6B4E3A" />
    <circle cx={35} cy={40} r={32} fill="#2E7D5B" />
    <circle cx={26} cy={32} r={14} fill="#3D9A70" />
  </svg>
);

const Mountain: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 300 200">
    <path d="M0 200 L110 40 L170 120 L210 70 L300 200 Z" fill="#1E5A43" />
    <path d="M110 40 L150 98 L130 92 L112 110 L95 88 L76 98 Z" fill={G.light} />
    <path d="M210 70 L236 108 L218 104 L206 116 L196 98 Z" fill={G.light} />
    <path d="M0 200 L110 40 L120 200 Z" fill="#164534" opacity={0.5} />
  </svg>
);

const Roastery: React.FC<{ t: number; hot: number }> = ({ t, hot }) => (
  <div style={{ position: "relative", width: 300, height: 330 }}>
    {new Array(5).fill(0).map((_, i) => {
      const k = ((t * 1.4 + i * 26) % 130) / 130;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 200 + Math.sin(k * 6 + i) * 14 - 20 * k,
            top: 70 - k * 120,
            width: 40 + k * 50,
            height: 40 + k * 50,
            borderRadius: "50%",
            background: "#EDEDE8",
            opacity: (1 - k) * 0.8 * (0.4 + hot * 0.6),
          }}
        />
      );
    })}
    <svg width={300} height={330} viewBox="0 0 300 330" style={{ position: "absolute", left: 0, top: 0 }}>
      <rect x={190} y={60} width={34} height={110} fill="#5A3A28" />
      <path d="M20 160 L150 90 L280 160 Z" fill="#7A4A30" />
      <rect x={40} y={158} width={220} height={170} fill="#F2E6D6" />
      <rect x={40} y={158} width={220} height={22} fill="#E0CDB4" />
      <rect x={124} y={232} width={52} height={96} rx={6} fill="#5A3A28" />
      <rect x={64} y={206} width={44} height={44} rx={6} fill={hot > 0.5 ? G.gold : "#C9B79F"} />
      <rect x={192} y={206} width={44} height={44} rx={6} fill={hot > 0.5 ? G.gold : "#C9B79F"} />
    </svg>
  </div>
);

const Store: React.FC = () => (
  <svg width={380} height={330} viewBox="0 0 380 330">
    <rect x={20} y={90} width={340} height={240} rx={10} fill={G.white} />
    <rect x={20} y={90} width={340} height={240} rx={10} fill="none" stroke="#CFE3D7" strokeWidth={4} />
    {new Array(8).fill(0).map((_, i) => (
      <path key={i} d={`M${10 + i * 45} 120 L${55 + i * 45} 120 L${55 + i * 45} 160 Q${32 + i * 45} 178 ${10 + i * 45} 160 Z`} fill={i % 2 ? G.white : G.green} />
    ))}
    <rect x={10} y={108} width={360} height={16} fill={G.house} />
    <rect x={60} y={190} width={110} height={110} rx={8} fill="#BFDCD0" />
    <rect x={210} y={190} width={110} height={140} rx={8} fill={G.house} />
    <rect x={60} y={30} width={260} height={70} rx={35} fill={G.green} />
    <text x={190} y={77} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={G.white} letterSpacing={2}>
      STARBUCKS
    </text>
  </svg>
);

const Pin: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <div style={{ transform: `translateY(${-(1 - p) * 700 + Math.sin(t / 10) * 6 * p}px)`, opacity: Math.min(1, p * 3) }}>
    <svg width={150} height={200} viewBox="0 0 150 200">
      <path d="M75 196 C75 196 8 112 8 70 A67 67 0 0 1 142 70 C142 112 75 196 75 196 Z" fill={G.green} stroke={G.white} strokeWidth={8} />
      <circle cx={75} cy={70} r={36} fill={G.white} />
      <path d="M58 56 h30 v18 a15 15 0 0 1 -30 0 z" fill={G.green} />
      <path d="M88 60 a8 8 0 0 1 0 14" stroke={G.green} strokeWidth={5} fill="none" />
    </svg>
  </div>
);

// ---------- capa plana del mapa ----------
const MapFlat: React.FC<{ p: number; cam: Cam; w: number }> = ({ p, cam, w }) => {
  const M = usePal();
  const clipH = cam.fy + 1100;
  const passed = (frac: number) => p >= frac - 0.002;
  const ripple = (k: number) => ((w - 480 + k * 22) % 66) / 66;
  // Solo dibujamos la franja del mapa cercana a la cámara (capas más chicas = render estable)
  const y0 = Math.max(0, Math.floor(cam.fy - 1900));
  const y1 = Math.min(PLANE_H, Math.ceil(clipH));
  return (
    <svg
      width={PLANE_W}
      height={y1 - y0}
      viewBox={`0 ${y0} ${PLANE_W} ${y1 - y0}`}
      style={{ position: "absolute", left: 0, top: y0 }}
    >
      <defs>
        <clipPath id="near">
          <rect x={-200} y={-200} width={PLANE_W + 400} height={Math.max(0, clipH + 200)} />
        </clipPath>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={M.ground[0]} />
          <stop offset="0.55" stopColor={M.ground[1]} />
          <stop offset="0.7" stopColor={M.ground[2]} />
          <stop offset="1" stopColor={M.ground[3]} />
        </linearGradient>
      </defs>
      <g clipPath="url(#near)">
        <rect width={PLANE_W} height={PLANE_H} fill="url(#ground)" />
        {/* colinas con curvas de nivel */}
        {[
          [1250, 3280, 1],
          [380, 3420, 0.8],
          [1500, 3750, 0.7],
        ].map(([x, y, k], i) =>
          [0, 1, 2, 3, 4].map((r) => (
            <ellipse
              key={`${i}-${r}`}
              cx={x}
              cy={y}
              rx={(420 - r * 75) * k}
              ry={(260 - r * 46) * k}
              fill={r === 0 ? M.hill : "none"}
              stroke={M.hillLine}
              strokeWidth={4}
            />
          )),
        )}
        {/* surcos de café */}
        <g transform="rotate(-8 900 3300)" opacity={0.85}>
          {new Array(28).fill(0).map((_, i) => (
            <line key={i} x1={80} x2={1720} y1={2950 + i * 52} y2={2950 + i * 52} stroke={M.rows} strokeWidth={16} strokeLinecap="round" strokeDasharray="1 28" />
          ))}
        </g>
        {/* río */}
        <path d="M-50 2760 C400 2620 700 2820 1100 2640 S1600 2480 1900 2520" stroke={M.river[0]} strokeWidth={90} fill="none" />
        <path d="M-50 2760 C400 2620 700 2820 1100 2640 S1600 2480 1900 2520" stroke={M.river[1]} strokeWidth={30} fill="none" />
        {/* ciudad: calles y manzanas */}
        <rect x={0} y={420} width={PLANE_W} height={1720} fill={M.city} />
        {new Array(9).fill(0).map((_, gy) =>
          new Array(9).fill(0).map((__, gx) => {
            const i = gy * 9 + gx;
            const park = rnd(i + 99) > 0.86;
            return (
              <rect
                key={i}
                x={120 + gx * 190}
                y={520 + gy * 190}
                width={150}
                height={150}
                rx={20}
                fill={park ? M.park : M.block}
              />
            );
          }),
        )}
        {/* plaza tostadero y local */}
        <circle cx={CTRL_PTS[STOP_IDX.roast][0]} cy={CTRL_PTS[STOP_IDX.roast][1]} r={150} fill={M.roastPlaza} opacity={0.8} />
        <circle cx={900} cy={680} r={190} fill={M.storePlaza} />
        {/* ruta */}
        <path d={PATH_D} stroke={M.casing} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={PATH_D} stroke={M.dash} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="2 26" />
        <path
          d={PATH_D}
          stroke={M.route}
          strokeOpacity={M.routeGlow}
          strokeWidth={70}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={`${LEN * p} ${LEN * 2}`}
        />
        <path
          d={PATH_D}
          stroke={M.route}
          strokeWidth={28}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={`${LEN * p} ${LEN * 2}`}
        />
        {/* paradas */}
        {[STOP_IDX.roast, STOP_IDX.city].map((idx, k) => {
          const [x, y] = CTRL_PTS[idx];
          const on = passed(k === 0 ? STOPS.roast : STOPS.city);
          return (
            <g key={idx}>
              <circle cx={x} cy={y} r={40} fill={M.stopFill} stroke={on ? M.route : M.dash} strokeWidth={10} />
              <circle cx={x} cy={y} r={16} fill={on ? G.gold : M.dash} />
            </g>
          );
        })}
        {/* ondas del destino */}
        {w > 480
          ? [0, 1, 2].map((k) => (
              <circle key={k} cx={900} cy={720} r={40 + ripple(k) * 240} fill="none" stroke={M.route} strokeWidth={8} opacity={1 - ripple(k)} />
            ))
          : null}
        {/* marcador */}
        {(() => {
          const m = pointAt(p);
          const pulse = (w % 40) / 40;
          return (
            <g>
              <circle cx={m.x} cy={m.y} r={30 + pulse * 50} fill={G.green} opacity={0.3 * (1 - pulse)} />
              <circle cx={m.x} cy={m.y} r={30} fill={G.white} />
              <circle cx={m.x} cy={m.y} r={18} fill={G.green} />
            </g>
          );
        })()}
      </g>
    </svg>
  );
};

export const World: React.FC = () => {
  const w = useCurrentFrame();
  const M = usePal();
  const beat = useContext(BeatCtx);
  const kick = beat.on ? beatPulse(w, beat.period, beat.offset, 8) : 0;
  const p = progressAt(w);
  const cam0 = camAt(w);
  const cam = { ...cam0, s: cam0.s * (1 + kick * 0.03) };
  const m = pointAt(p);
  const hot = interpolate(w, [175, 200], [0, 1], CL);
  const pinP = (() => {
    const t = w - 470;
    if (t < 0) return 0;
    const k = Math.min(1, t / 14);
    return k < 1 ? k * k : 1 - Math.abs(Math.sin((t - 14) / 3)) * Math.exp(-(t - 14) / 6) * 0.08;
  })();
  const fadeIn = M.night ? 1 : interpolate(w, [0, 12], [0, 1], CL);

  return (
    <AbsoluteFill style={{ background: M.bg, fontFamily, opacity: fadeIn, overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: PERSP, perspectiveOrigin: `50% ${ORIGIN_Y}px` }}>
        <div
          style={{
            position: "absolute",
            left: 540,
            top: FOCUS_Y,
            width: 0,
            height: 0,
            transform: `scale(${cam.s}) rotateX(${cam.rx}deg) rotateZ(${cam.rz}deg)`,
          }}
        >
          <div style={{ position: "absolute", left: -cam.fx, top: -cam.fy, width: PLANE_W, height: PLANE_H }}>
            <MapFlat p={p} cam={cam} w={w} />
          </div>
        </div>
      </AbsoluteFill>
      <Billboards
        cam={cam}
        items={[
          ...TREES.map((t, i) => ({ key: `t${i}`, x: t.x, y: t.y, node: <Tree s={t.s} /> })),
          { key: "m1", x: 1250, y: 3330, node: <Mountain w={620} /> },
          { key: "m2", x: 380, y: 3460, node: <Mountain w={480} /> },
          { key: "roast", x: 260, y: 2560, node: <Roastery t={w} hot={hot} /> },
          ...BUILDINGS.map((b) => ({ key: `b${b.i}`, x: b.x, y: b.y, node: <Building w={b.w} h={b.h} c={b.c} i={b.i} /> })),
          { key: "store", x: 900, y: 600, node: <Store /> },
          {
            key: "cup",
            x: m.x,
            y: m.y + 1,
            lift: 30 + Math.sin(w / 8) * 8,
            node: (
              <div style={{ filter: "drop-shadow(0 18px 18px rgba(19,37,31,0.35))", opacity: w > 470 ? 1 - Math.min(1, (w - 470) / 10) : 1 }}>
                <CupIcon size={90} t={w} steam={1} />
              </div>
            ),
          },
          { key: "pin", x: 900, y: 722, lift: 10, node: <Pin p={pinP} t={w} /> },
        ]}
      />
      {/* niebla de horizonte */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(to bottom, rgb(${M.fog}) 0%, rgba(${M.fog},0.92) 14%, rgba(${M.fog},0) 38%)`,
        }}
      />
      <AbsoluteFill
        style={{ background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, ${M.vignette} 100%)` }}
      />
      <Overlays w={w} p={p} />
    </AbsoluteFill>
  );
};
