import React from "react";
import { Composition } from "remotion";
import { Film } from "./Film";
import { Opening } from "./Opening";

export const RemotionRoot: React.FC = () => (<>
  <Composition id="Film" component={Film} durationInFrames={3600} fps={60} width={1920} height={1080} />
  <Composition id="FilmBlur" component={Film} durationInFrames={14400} fps={240} width={1920} height={1080} />
  <Composition id="Opening" component={Opening} durationInFrames={1} fps={30} width={1920} height={1080} />
</>);
