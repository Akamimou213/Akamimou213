import React from 'react';
import {Composition, Still, useCurrentFrame} from 'remotion';
import {Film} from './Film';
import {Screens} from './Screens';
import {DURATION, FPS, H, W} from './lib/cues';
import {VFilm, VH, VW} from './vertical/film';

// Blur pass: many instants inside one exposure, averaged later. `times` lists them in seconds.
const Sub: React.FC<{times: number[]}> = ({times}) => <Film t={times[Math.min(useCurrentFrame(), times.length - 1)]} />;
const Main: React.FC = () => <Film t={useCurrentFrame() / FPS} sound />;
const SubV: React.FC<{times: number[]}> = ({times}) => <VFilm t={times[Math.min(useCurrentFrame(), times.length - 1)]} />;
const MainV: React.FC = () => <VFilm t={useCurrentFrame() / FPS} />;
const len = ({props}: {props: {times: number[]}}) => ({durationInFrames: props.times.length});
export const Root: React.FC = () => (
  <>
    <Composition id="Vertical" component={MainV} width={VW} height={VH} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
    <Composition id="SubV" component={SubV} width={VW} height={VH} fps={FPS} durationInFrames={1} defaultProps={{times: [0]}} calculateMetadata={len} />
    <Composition id="Film" component={Main} width={W} height={H} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
    <Composition id="Sub" component={Sub} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{times: [0]}} calculateMetadata={len} />
    <Still id="Screens" component={Screens} width={3600} height={1960} />
  </>
);
