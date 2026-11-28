import { Composition } from "remotion";
import { Ad, AD_DURATION } from "./Ad";
import { StarbucksAd, STARBUCKS_DURATION } from "./starbucks/StarbucksAd";
import { StarbucksRock } from "./starbucks/Rock";
import { KineticAd, KINETIC_DURATION } from "./kinetic/KineticAd";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NativaCafe"
        component={Ad}
        durationInFrames={AD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StarbucksSpec"
        component={StarbucksAd}
        durationInFrames={STARBUCKS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StarbucksRock"
        component={StarbucksRock}
        durationInFrames={STARBUCKS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StarbucksKinetic"
        component={KineticAd}
        durationInFrames={KINETIC_DURATION}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
