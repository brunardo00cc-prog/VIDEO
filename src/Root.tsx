import { Composition } from "remotion";
import { Ad, AD_DURATION } from "./Ad";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NativaCafe"
      component={Ad}
      durationInFrames={AD_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
