import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { CL } from "./anim";
import { Background, T } from "./Background";
import { ChatScene } from "./ChatBubble";
import { EndLogo } from "./EndLogo";
import { ImpactWord } from "./ImpactWord";
import { LogoGlow } from "./LogoGlow";
import { LyricsCard } from "./LyricsCard";
import { OrderWidget } from "./OrderWidget";
import { DURATION, FPS } from "./theme";

// Música: rock original 120 BPM (ElevenLabs). Recortamos 0.48 s para que cada golpe caiga en múltiplos de 30 frames.
const MUSIC_TRIM = Math.round(0.48 * FPS);

const SFX: { src: string; at: number; vol: number }[] = [
  { src: "whoosh.mp3", at: T.order - 4, vol: 0.55 },
  { src: "pop.mp3", at: T.order + 4, vol: 0.5 },
  { src: "whoosh2.mp3", at: T.chat - 16, vol: 0.45 },
  { src: "pop.mp3", at: T.chat, vol: 0.7 },
  { src: "pop.mp3", at: T.chat + 60, vol: 0.6 },
  { src: "whoosh3.mp3", at: T.chat + 108, vol: 0.4 },
  { src: "pop.mp3", at: T.chat + 120, vol: 0.7 },
  { src: "pop.mp3", at: T.chat + 180, vol: 0.6 },
  { src: "impact.mp3", at: T.impact, vol: 0.9 },
  { src: "whoosh.mp3", at: T.lyrics - 4, vol: 0.5 },
  { src: "click.mp3", at: T.lyrics + 120, vol: 0.5 },
  { src: "whoosh2.mp3", at: T.lyrics + 220, vol: 0.45 },
  { src: "whoosh3.mp3", at: T.end - 6, vol: 0.5 },
];

export const KINETIC_DURATION = DURATION;

export const KineticAd: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Background />
    <Sequence durationInFrames={T.order + 2}>
      <LogoGlow />
    </Sequence>
    <Sequence from={T.order} durationInFrames={T.chat - T.order}>
      <OrderWidget />
    </Sequence>
    <Sequence from={T.chat} durationInFrames={T.impact - T.chat}>
      <ChatScene />
    </Sequence>
    <Sequence from={T.impact} durationInFrames={T.lyrics - T.impact}>
      <ImpactWord text="SIN FILAS." />
    </Sequence>
    <Sequence from={T.lyrics} durationInFrames={T.clean - T.lyrics}>
      <LyricsCard />
    </Sequence>
    <Sequence from={T.end}>
      <EndLogo />
    </Sequence>

    <Audio
      src={staticFile("kinetic/rock.mp3")}
      trimBefore={MUSIC_TRIM}
      volume={(f) => 0.75 * interpolate(f, [DURATION - 20, DURATION], [1, 0.25], CL)}
    />
    {SFX.map((x, i) => (
      <Sequence key={i} from={x.at} durationInFrames={60}>
        <Audio src={staticFile(`kinetic/${x.src}`)} volume={x.vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
