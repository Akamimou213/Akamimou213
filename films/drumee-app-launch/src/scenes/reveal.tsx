import React from 'react';
import {E, inv, lerp, tw} from '../lib/motion';
import {Line, say} from '../lib/type';
import {DROP, H, W} from '../lib/cues';
import {project, Rig} from '../ui/phone';
import {PH, PW} from '../ui/kit';

export const VIOLET = 'linear-gradient(180deg,#6058FF 0%,#4E45F0 100%)';
export type Rect = {x: number; y: number; w: number; h: number; r: number};
const full: Rect = {x: 0, y: 0, w: W, h: H, r: 0};
const shrink = (a: Rect, b: Rect, u: number): Rect => ({x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, u), h: lerp(a.h, b.h, u), r: lerp(a.r, b.r, u)});
export const OUT1: [number, number] = [11.86, 12.5], OUT2: [number, number] = [43.62, 44.22], HIT2 = 40.3;
// Where the violet field is. It is born on a landing and ends as a part of the app.
export const field1 = (t: number, g: Rig): Rect | null => {
  if (t < DROP || t > OUT1[1]) return null;
  const w = PW * g.s, h = PH * g.s;
  return shrink(full, {x: g.x - w / 2, y: g.y - h / 2, w, h, r: 56 * g.s}, tw(t, OUT1[0], OUT1[1], E.inOutQuint));
};
export const field2 = (t: number, g: Rig): Rect | null => {
  if (t < HIT2 || t > OUT2[1] + 0.02) return null;
  const [x, y] = project(g, 343.5, 569), s = 17 * g.s;
  return shrink(full, {x, y, w: s, h: s, r: 4.5 * g.s}, tw(t, OUT2[0], OUT2[1], E.inOutQuint));
};
export const Field: React.FC<{t: number; t0: number; at: [number, number]; rect: Rect; children?: React.ReactNode}> = ({t, t0, at, rect: q, children}) => {
  const R = 1500 * E.outExpo(inv(t0, t0 + 0.62, t));
  return <div style={{position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, borderRadius: q.r, background: VIOLET, overflow: 'hidden', clipPath: t < t0 + 0.62 ? `circle(${R}px at ${at[0]}px ${at[1]}px)` : undefined}}>{children}</div>;
};
const white = {wet: '#B7B1FF', dry: '#FFFFFF'};
export const Meet: React.FC<{t: number; rect: Rect}> = ({t, rect}) => {
  const k = rect.w / W, o = 1 - inv(OUT1[0] + 0.1, OUT1[0] + 0.34, t);
  return (
    <div style={{position: 'absolute', left: rect.w / 2 - W / 2, top: rect.h / 2 - H / 2, width: W, height: H, transform: `scale(${k})`, opacity: o}}>
      <Line t={t} words={say('Meet Drumee', [8.95, 9.3])} size={250} x={W / 2} y={796} out={9.98} outDir={[0, 0.7]} {...white} />
      <Line t={t} words={say('The workspace', [10.2, 10.5])} size={214} x={W / 2} y={532} {...white} />
      <Line t={t} words={say('for client work', [10.86, 11.1, 11.36])} size={214} x={W / 2} y={748} {...white} />
    </div>
  );
};
