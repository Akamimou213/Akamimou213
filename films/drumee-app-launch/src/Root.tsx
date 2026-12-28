import React from 'react';
import {Composition, Still, useCurrentFrame} from 'remotion';
import {Film} from './Film';
import {Screens} from './Screens';
import {DURATION, FPS, H, W} from './lib/cues';
import {Page, PAGE, SCENES, VH, VW} from './vertical/scenes';

// Blur pass: many instants inside one exposure, averaged later. `times` lists them in seconds.
const Sub: React.FC<{times: number[]}> = ({times}) => <Film t={times[Math.min(useCurrentFrame(), times.length - 1)]} />;
const Main: React.FC = () => <Film t={useCurrentFrame() / FPS} sound />;
export const Root: React.FC = () => (
  <>
    <Composition id="Film" component={Main} width={W} height={H} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
    <Composition id="Sub" component={Sub} width={W} height={H} fps={FPS} durationInFrames={1} defaultProps={{times: [0]}} calculateMetadata={({props}) => ({durationInFrames: props.times.length})} />
 <Still id="Page" component={Page} width={PAGE.w} height={PAGE.h} />
    <Still id="Scene" component={({i}: {i: number}) => <>{SCENES[i].el}</>} width={VW} height={VH} defaultProps={{i: 0}} />
    <Still id="Screens" component={Screens} width={3600} height={1960} />
  </>
);
