import React from "react";
import { Composition } from "remotion";
import { EiffelVideo } from "./examples/eiffel/EiffelVideo";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./theme";

export const Root: React.FC = () => (
  <Composition
    id="KineticExample"
    component={EiffelVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
