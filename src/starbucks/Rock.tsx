import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CupIcon } from "./Cup";
import { CL, lerp, Words } from "./common";
import { Wordmark } from "./Intro";
import { Outro } from "./Outro";
import { BeatCtx, beatPulse, PalCtx } from "./pal";
import { fontFamily, G, NIGHT, TOTAL } from "./theme";
import { World } from "./World";

// Música rock original (ElevenLabs) a 120 BPM: un golpe cada 15 frames, el primero en el frame 14
export const BEAT = 15;
export const B0 = 14;
const b = (k: number) => B0 + BEAT * k;

const WORLD_FROM = b(6); // 104
const OUTRO_FROM = b(42); // 644
const SLAMS: { at: number; lines: string[] }[] = [
  { at: b(6), lines: ["ORIGEN"] },
  { at: b(17), lines: ["TOSTADO"] },
  { at: b(25), lines: ["PARA", "VOS"] },
  { at: b(33), lines: ["PRÓXIMA", "PARADA"] },
];

const VO: { from: number; a: number; b: number }[] = [
  { from: 118, a: 0, b: 4.4 },
  { from: 278, a: 4.7, b: 7.75 },
  { from: 406, a: 7.9, b: 8.8 },
  { from: 438, a: 8.85, b: 9.75 },
  { from: 478, a: 9.8, b: 10.85 },
  { from: 526, a: 10.95, b: 13.2 },
  { from: 674, a: 13.25, b: 14.45 },
];
const voActive = (f: number) => VO.some((v) => f >= v.from - 4 && f <= v.from + (v.b - v.a) * 30 + 4);
const POPS = [60, 90, 180, 195, 300, 330, 375, 450, 465].map((w) => w + WORLD_FROM);

// ---------- Intro: orbe verde que late con el beat y golpe del logo ----------
const IntroRock: React.FC = () => {
  const f = useCurrentFrame();
  const slamAt = b(4);
  const beatsDone = Math.max(0, Math.min(4, Math.floor((f - B0) / BEAT) + 1));
  const pulse = beatPulse(f, BEAT, B0, 9);
  const orb = f < slamAt ? 120 + beatsDone * 55 + pulse * 40 : 0;
  const slam = interpolate(f, [slamAt, slamAt + 8], [0, 1], { ...CL, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const flash = interpolate(f, [slamAt, slamAt + 6], [0.9, 0], CL);
  const shake = f >= slamAt && f < slamAt + 10 ? Math.sin(f * 9) * (10 - (f - slamAt)) * 2 : 0;
  return (
    <AbsoluteFill style={{ background: "#242221", fontFamily, alignItems: "center", justifyContent: "center" }}>
      {f < slamAt ? (
        <div
          style={{
            width: orb,
            height: orb,
            borderRadius: "50%",
            background: `radial-gradient(circle, #7CFFC0 0%, ${G.green} 45%, rgba(0,99,65,0) 72%)`,
            boxShadow: `0 0 ${80 + pulse * 120}px rgba(0,178,106,${0.5 + pulse * 0.4})`,
            opacity: f < B0 ? f / B0 : 1,
          }}
        />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `translate(${shake}px, ${-shake * 0.6}px) scale(${1.35 - slam * 0.35})` }}>
          <div style={{ filter: `drop-shadow(0 0 ${40 + pulse * 40}px rgba(0,178,106,0.7))` }}>
            <CupIcon size={260} t={f} steam={lerp(f, [slamAt, slamAt + 20], [0, 1])} />
          </div>
          <div style={{ marginTop: 40, textShadow: "0 0 30px rgba(0,178,106,0.6)" }}>
            <Wordmark delay={slamAt - 18} size={116} />
          </div>
          <Words
            text="Tu pausa, en camino"
            delay={b(5)}
            stagger={4}
            style={{ marginTop: 30, fontSize: 48, color: G.light, letterSpacing: 2 }}
          />
        </div>
      )}
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: f >= slamAt ? flash : 0 }} />
    </AbsoluteFill>
  );
};

// ---------- Palabra gigante que golpea en el beat ----------
const Slam: React.FC<{ lines: string[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 4], [0, 1], { ...CL, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const outP = interpolate(f, [11, 16], [0, 1], CL);
  const longest = Math.max(...lines.map((l) => l.length));
  const big = Math.min(240, Math.floor(980 / (longest * 0.74)));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily }}>
      <AbsoluteFill style={{ background: "#0E1110", opacity: 0.82 * (1 - outP) }} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [0, 3], [0.35, 0], CL) }} />
      <div
        style={{
          transform: `scale(${1.6 - inP * 0.6 + outP * 0.25}) skewX(${(1 - inP) * -12}deg) translateX(${outP * 260}px)`,
          filter: `blur(${(1 - inP) * 14 + outP * 22}px)`,
          opacity: 1 - outP,
          textAlign: "center",
        }}
      >
        {lines.map((l) => (
          <div
            key={l}
            style={{
              fontSize: big,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -6,
              background: "linear-gradient(180deg, #FFFFFF 0%, #E6ECE9 45%, #8C9994 52%, #F4F7F5 100%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 30px rgba(0,178,106,0.55)) drop-shadow(0 10px 0 rgba(0,99,65,0.9))",
            }}
          >
            {l}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Destello verde en cada compás dentro del mapa
const BarFlash: React.FC = () => {
  const f = useCurrentFrame();
  const p = beatPulse(f, BEAT * 4, 30, 10);
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, rgba(0,178,106,${0.18 * p}) 0%, rgba(0,0,0,0) 70%)` }} />;
};

export const StarbucksRock: React.FC = () => (
  <PalCtx.Provider value={NIGHT}>
    <BeatCtx.Provider value={{ period: BEAT, offset: 0, on: true }}>
      <AbsoluteFill style={{ background: "#242221" }}>
        <Sequence durationInFrames={WORLD_FROM}>
          <IntroRock />
        </Sequence>
        <Sequence from={WORLD_FROM} durationInFrames={OUTRO_FROM - WORLD_FROM}>
          <World />
          <BarFlash />
        </Sequence>
        <Sequence from={OUTRO_FROM}>
          <Outro rock />
        </Sequence>
        <Sequence from={OUTRO_FROM} durationInFrames={8}>
          <FlashOut />
        </Sequence>
        {SLAMS.map((s) => (
          <Sequence key={s.at} from={s.at} durationInFrames={17}>
            <Slam lines={s.lines} />
          </Sequence>
        ))}

        <Audio
          src={staticFile("starbucks/rock.mp3")}
          volume={(f) => {
            const duck = voActive(f) ? 0.34 : 0.62;
            return duck * interpolate(f, [TOTAL - 12, TOTAL], [1, 0], CL);
          }}
        />
        {VO.map((v, i) => (
          <Sequence key={`vo${i}`} from={v.from} durationInFrames={Math.ceil((v.b - v.a) * 30) + 4}>
            <Audio src={staticFile("starbucks/vo.mp3")} trimBefore={Math.round(v.a * 30)} trimAfter={Math.round(v.b * 30)} volume={1.15} />
          </Sequence>
        ))}
        {[b(4), ...SLAMS.map((s) => s.at), OUTRO_FROM].map((f) => (
          <Sequence key={`i${f}`} from={f} durationInFrames={30}>
            <Audio src={staticFile("starbucks/impact.mp3")} volume={0.55} />
          </Sequence>
        ))}
        {SLAMS.map((s) => (
          <Sequence key={`w${s.at}`} from={s.at - 9} durationInFrames={20}>
            <Audio src={staticFile("starbucks/whoosh.mp3")} volume={0.35} />
          </Sequence>
        ))}
        {POPS.map((f) => (
          <Sequence key={`p${f}`} from={f} durationInFrames={8}>
            <Audio src={staticFile("starbucks/pop.mp3")} volume={0.15} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </BeatCtx.Provider>
  </PalCtx.Provider>
);

const FlashOut: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [0, 7], [0.8, 0], CL) }} />;
};
