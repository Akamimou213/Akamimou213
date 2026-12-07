import React from 'react';
import { Composition } from 'remotion';
import { C08WhichFinal, c08Defaults, c08Schema } from './C08WhichFinal';

export const Root: React.FC = () => (
  <>
    <Composition id="C08WhichFinal" component={C08WhichFinal} schema={c08Schema} defaultProps={c08Defaults}
      durationInFrames={240} fps={30} width={1080} height={1920} />
  </>
);
