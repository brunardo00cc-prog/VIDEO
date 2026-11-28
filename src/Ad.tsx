import React from "react";
import { AbsoluteFill } from "remotion";
import { linearTiming, springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Intro } from "./scenes/Intro";
import { Hook } from "./scenes/Hook";
import { AppScene } from "./scenes/AppScene";
import { Stats } from "./scenes/Stats";
import { Ready } from "./scenes/Ready";
import { Outro } from "./scenes/Outro";

const T = 15;
const st = springTiming({ config: { damping: 200 }, durationInFrames: T });

export const SCENES = [90, 90, 210, 150, 150, 150];
export const AD_DURATION = SCENES.reduce((a, b) => a + b, 0) - T * (SCENES.length - 1);

export const Ad: React.FC = () => (
  <AbsoluteFill>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENES[0]}>
        <Intro />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={st} />
      <TransitionSeries.Sequence durationInFrames={SCENES[1]}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={SCENES[2]}>
        <AppScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={st} />
      <TransitionSeries.Sequence durationInFrames={SCENES[3]}>
        <Stats />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={st} />
      <TransitionSeries.Sequence durationInFrames={SCENES[4]}>
        <Ready />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence durationInFrames={SCENES[5]}>
        <Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
