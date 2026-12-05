import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { Intro } from "./Intro";
import { Outro } from "./Outro";
import { World } from "./World";
import { TOTAL } from "./theme";

// Tramos de la locución (segundos dentro de vo.mp3) y dónde caen en el video (frame)
const VO: { from: number; a: number; b: number }[] = [
  { from: 102, a: 0, b: 4.4 }, // Cada taza empieza lejos... donde nace el grano
  { from: 262, a: 4.7, b: 7.75 }, // Se tuesta con cuidado, y viaja hasta vos
  { from: 392, a: 7.9, b: 8.8 }, // Tu nombre
  { from: 428, a: 8.85, b: 9.75 }, // Tu bebida
  { from: 462, a: 9.8, b: 10.85 }, // A tu manera
  { from: 528, a: 10.95, b: 13.2 }, // Tu próxima parada: Starbucks
  { from: 674, a: 13.25, b: 14.45 }, // Hacé una pausa
];
const WHOOSH = [88, 250, 286, 418, 644];
const POP = [150, 186, 300, 336, 370, 470, 496];

const voActive = (f: number) => VO.some((v) => f >= v.from - 6 && f <= v.from + (v.b - v.a) * 30 + 6);

export const STARBUCKS_DURATION = TOTAL;

export const StarbucksAd: React.FC = () => (
  <AbsoluteFill style={{ background: "#13251F" }}>
    <Sequence durationInFrames={104}>
      <Intro />
    </Sequence>
    <Sequence from={90} durationInFrames={578}>
      <World />
    </Sequence>
    <Sequence from={650}>
      <Outro />
    </Sequence>

    <Audio
      src={staticFile("starbucks/music.mp3")}
      volume={(f) => {
        const duck = voActive(f) ? 0.32 : 0.7;
        const fade = interpolate(f, [0, 8, TOTAL - 24, TOTAL], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return duck * fade;
      }}
    />
    {VO.map((v, i) => (
      <Sequence key={`vo${i}`} from={v.from} durationInFrames={Math.ceil((v.b - v.a) * 30) + 4}>
        <Audio src={staticFile("starbucks/vo.mp3")} trimBefore={Math.round(v.a * 30)} trimAfter={Math.round(v.b * 30)} volume={1} />
      </Sequence>
    ))}
    {WHOOSH.map((f) => (
      <Sequence key={`w${f}`} from={f} durationInFrames={30}>
        <Audio src={staticFile("starbucks/whoosh.mp3")} volume={0.45} />
      </Sequence>
    ))}
    {POP.map((f) => (
      <Sequence key={`p${f}`} from={f} durationInFrames={8}>
        <Audio src={staticFile("starbucks/pop.mp3")} volume={0.18} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
