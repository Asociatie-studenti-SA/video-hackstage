import { Composition } from "remotion";
import { StageBuddyShowcase } from "./StageBuddyShowcase";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StageBuddyShowcase"
        component={StageBuddyShowcase}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
