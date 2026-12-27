import React from "react";
import { Composition } from "remotion";
import { Opening } from "./Opening";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Opening" component={Opening} durationInFrames={300} fps={30} width={1920} height={1080} />
  </>
);
