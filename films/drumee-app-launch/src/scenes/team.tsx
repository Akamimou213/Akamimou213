import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, E, hash, inv, lerp, mix, spring} from '../lib/motion';
import {INK, Line, VIO} from '../lib/type';
import {W} from '../lib/cues';
import {C} from '../ui/kit';

// The price is about people only: one person, one seat to pay for. No apps are ever shown next to it.
export const lay = (n: number) => { const p = Math.min(218, 1790 / n); return {p, s: p * 0.84}; };
export const place = (i: number, n: number, y: number) => { const {p, s} = lay(n); return {x: W / 2 + (i - (n - 1) / 2) * p, s, py: y - s * 0.58, sy: y + s * 0.58}; };
export const WHO = ['julie', 'lucas', 'brenda', 'AR'] as const;

export const PersonGlyph: React.FC<{s: number; c: string}> = ({s, c}) => <svg width={s} height={s} viewBox="0 0 24 24"><circle cx={12} cy={7.6} r={4.7} fill={c} /><path d="M2.8 21.6c.4-5 4.2-7.6 9.2-7.6s8.8 2.6 9.2 7.6c0 .5-.4.9-.9.9H3.7c-.5 0-.9-.4-.9-.9z" fill={c} /></svg>;
export const PersonTile: React.FC<{i: number; x: number; y: number; s: number; k?: number; o?: number; fresh?: number}> = ({i, x, y, s, k = 1, o = 1, fresh = 0}) => {
  const n = WHO[i];
  return (
    <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `scale(${k})`, opacity: o, borderRadius: s * 0.25, overflow: 'hidden', background: n === 'AR' ? '#6E68CF' : mix('#FFFFFF', VIO, fresh), boxShadow: `0 ${s * 0.07}px ${s * 0.18}px rgba(44,34,130,.17)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {n === 'AR' ? <span style={{color: '#fff', fontWeight: 600, fontSize: s * 0.36, letterSpacing: '-0.02em'}}>AR</span> : n ? <Img src={staticFile(`app/${n}.jpg`)} style={{position: 'absolute', left: '-4%', top: '-3%', width: '108%', height: '108%', objectFit: 'cover', objectPosition: n === 'lucas' ? '62% 30%' : '50% 30%'}} /> : <PersonGlyph s={s * 0.56} c={mix(C.ind, '#FFFFFF', fresh)} />}
    </div>
  );
};
// one paid seat
export const SeatTile: React.FC<{x: number; y: number; s: number; k?: number; o?: number; rot?: number}> = ({x, y, s, k = 1, o = 1, rot = 0}) => (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(${rot}deg) scale(${k})`, opacity: o, borderRadius: s * 0.25, background: '#17142F', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: s * 0.03, boxShadow: `0 ${s * 0.07}px ${s * 0.18}px rgba(20,14,60,.22)`}}>
    <span style={{fontSize: s * 0.44, fontWeight: 620, lineHeight: 1, letterSpacing: '-0.04em'}}>$</span><span style={{fontSize: s * 0.185, fontWeight: 560, lineHeight: 1, letterSpacing: '-0.02em', color: '#C9C5FF'}}>1 seat</span>
  </div>
);
const stamp = (t: number, a: number) => { const u = inv(a - 0.11, a, t); return {k: lerp(2.1, 1, E.inQuad(u)) * (1 - 0.1 * (t > a ? Math.exp(-16 * (t - a)) * Math.cos(34 * (t - a)) : 0)), o: clamp(u * 2.4)}; };

// Hire one, pay for one more seat. Hire ten, pay for ten more.
export const HIRE1 = 0.68, SEAT1 = 2.3, HIRE10 = 3.18, SEAT10 = 4.24;
export const joined = (t: number, one: number, ten: number) => { let n = 5 + spring(t, one, 150, 20); for (let i = 0; i < 10; i++) n += spring(t, ten + i * 0.035, 150, 20); return n; };
export const joinAt = (i: number, one: number, ten: number) => (i < 5 ? -9 : i === 5 ? one : ten + (i - 6) * 0.035);
export const TeamHook: React.FC<{t: number}> = ({t}) => {
  if (t > 5.4) return null;
  const n = joined(t, HIRE1, HIRE10), out = E.inCubic(inv(4.98, 5.3, t)), dy = 520 * out;
  const say = (w: string, a: number) => ({w, t: a});
  const ink = {wet: '#17142F', dry: '#17142F'};
  return (
    <div style={{opacity: 1 - inv(0.3, 1, out)}}>
      {Array.from({length: 16}, (_, i) => {
        const a = joinAt(i, HIRE1, HIRE10), p = spring(t, a, 170, 17), q = place(i, n, lerp(790, 764, inv(6, 16, n))), sa = i < 5 ? -9 : i === 5 ? SEAT1 : SEAT10 + (i - 6) * 0.036, st = stamp(t, sa);
        const bump = t > sa && sa > 0 ? -q.s * 0.12 * Math.sin(Math.PI * inv(sa, sa + 0.2, t)) : 0;
        return (
          <React.Fragment key={i}>
            {t > a && <PersonTile i={i} x={q.x + (1 - p) * 460} y={q.py + dy + bump - 70 * Math.sin(Math.PI * clamp(p))} s={q.s} k={clamp(p * 1.7)} fresh={i >= 5 ? 1 : 0} />}
            {t > sa - 0.11 && <SeatTile x={q.x} y={q.sy + dy} s={q.s} k={st.k} o={st.o} />}
          </React.Fragment>
        );
      })}
      <Line t={t} words={[say('Hire', -0.6), say('1', -0.55), say('person', -0.5)]} size={264} x={W / 2} y={300} weight={640} out={1.3} od={0.18} />
      <Line t={t} words={[say('You', 1.42), say('pay', 1.53), say('for', 1.68)]} size={96} x={W / 2} y={128} out={2.76} od={0.18} wet="#5D5B7D" dry="#5D5B7D" />
      <Line t={t} words={[say('+1', 1.95), say('seat', 2.28)]} size={320} x={W / 2} y={336} weight={660} rise={0.24} out={2.72} od={0.18} {...ink} />
      <Line t={t} words={[say('Hire', 2.9), say('10', 3.16)]} size={320} x={W / 2} y={310} weight={640} rise={0.24} out={3.58} od={0.18} />
      <Line t={t} words={[say('You', 3.7), say('pay', 3.84), say('for', 4.04)]} size={96} x={W / 2} y={128} out={4.94} wet="#5D5B7D" dry="#5D5B7D" />
      <Line t={t} words={[say('+10', 4.22), say('seats', 4.42)]} size={320} x={W / 2} y={336} weight={660} rise={0.24} out={4.94} {...ink} />
    </div>
  );
};
export {hash, INK};
