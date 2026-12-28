import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, E, inv, spring, tw} from '../lib/motion';
import {Line, say} from '../lib/type';
import {W} from '../lib/cues';

// 'on' + the official logo: the logo is the last word of the sentence.
export const LOGO = {x: 560, y: 498, k: 5.1};                      // 202 x 40 units, scaled by k
export const LAND = 51.08;
export const End: React.FC<{t: number}> = ({t}) => {
  if (t < 49.5) return null;
  const wipe = tw(t, LAND + 0.04, LAND + 0.46, E.outQuart), b = spring(t, 52.0, 170, 20), full = t > LAND + 0.46;
  const w = 202 * LOGO.k, h = 40 * LOGO.k, m = 50 * LOGO.k;
  return (
    <>
      <Line t={t} words={say('Run your next', [49.72, 49.94, 50.12])} size={176} x={W / 2} y={186} />
      <Line t={t} words={say('client project', [50.36, 50.62])} size={176} x={W / 2} y={362} />
      <Line t={t} words={say('on', [50.94])} size={176} x={490} y={LOGO.y + h * 0.58 + 22} align="right" />
      <div style={{position: 'absolute', left: LOGO.x - LOGO.k, top: LOGO.y - LOGO.k, width: 204 * LOGO.k, height: 42 * LOGO.k, clipPath: full ? undefined : `inset(0 ${(1 - wipe) * 75}% 0 ${(m / w) * 100}%)`, opacity: t > LAND + 0.03 ? 1 : 0}}>
        <Img src={staticFile('brand/logo.svg')} style={{position: 'absolute', left: full ? 0 : -(1 - wipe) * 190, top: 0, width: 204 * LOGO.k, height: 42 * LOGO.k}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 868, display: 'flex', justifyContent: 'center', gap: 34, opacity: clamp(b * 1.5), transform: `translateY(${(1 - b) * 60}px)`}}>
        <Img src={staticFile('brand/app-store.svg')} style={{height: 96}} />
        <Img src={staticFile('brand/google-play.png')} style={{height: 96}} />
      </div>
    </>
  );
};
void inv;
