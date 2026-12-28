import React from 'react';
import {clamp, E, hash, inv, lerp, mix, spring} from '../lib/motion';
import {INK, Line, say, VIO} from '../lib/type';
import {DROP, H, W} from '../lib/cues';
import {Glyph} from '../ui/kit';
import {TeamHook} from './team';

// The pieces of one client project, each in a different app. They come back inside Drumee later.
type App = 'chat' | 'files' | 'mail' | 'task' | 'meet';
const Piece: React.FC<{t: number; t0: number; x: number; y: number; from: [number, number]; rot: number; w: number; app: App; children: React.ReactNode; i: number}> = ({t, t0, x, y, from, rot, w, app, children, i}) => {
  if (t < t0 || t > DROP + 0.6) return null;
  const p = spring(t, t0, 130, 16), dr = t - t0, dx = x - W / 2, dy = y - H / 2, L = Math.hypot(dx, dy);
  let X = lerp(from[0], x, p) + (dx / L) * dr * 9, Y = lerp(from[1], y, p) + (dy / L) * dr * 9, R = lerp(0, rot, p) + dr * (i % 2 ? 0.9 : -0.9);
  const pull = E.inCubic(inv(8.28, DROP, t)); X -= (dx / L) * 46 * pull; Y -= (dy / L) * 46 * pull;           // everything leans in before the hit
  const h = Math.max(0, t - DROP); if (h > 0) { const u = 2600 * h * (1 - 0.35 * h); X += (dx / L) * u; Y += (dy / L) * u; R += (i % 2 ? 1 : -1) * 260 * h; }
  return (
    <div style={{position: 'absolute', left: X, top: Y, transform: `translate(-50%,-50%) rotate(${R}deg) scale(${lerp(0.35, 1, p)})`, opacity: clamp(dr / 0.06), width: w, height: 132, borderRadius: 30, background: '#fff', boxShadow: '0 26px 60px rgba(44,34,130,.18), 0 6px 14px rgba(44,34,130,.08)'}}>
      <div style={{position: 'absolute', left: -26, top: -26, width: 70, height: 70, borderRadius: 19, background: '#17142F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Glyph n={app} s={36} c="#fff" k="#17142F" /></div>
      <div style={{position: 'absolute', left: 62, right: 26, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, color: INK, whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};
const T1: React.CSSProperties = {fontSize: 37, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.1}, T2: React.CSSProperties = {fontSize: 27, fontWeight: 460, color: '#6B6890', letterSpacing: '-0.015em', lineHeight: 1.1};

export const Hook: React.FC<{t: number}> = ({t}) => {
  if (t > DROP + 0.7) return null;
  const scat = (i: number) => { const p = E.outCubic(inv(6.9, 8.3, t)); return `translate(${(hash(i) - 0.35) * 46 * p + (i - 4) * 9 * p}px,${(hash(i + 20) - 0.5) * 120 * p}px) rotate(${(hash(i + 40) - 0.5) * 46 * p}deg)`; };
  const w2 = [6.22, 6.46];
  return (
    <>
      <TeamHook t={t} />
      <Line t={t} words={say('Your client work', [5.32, 5.5, 5.68])} size={158} x={W / 2} y={462} out={8.14} outDir={[0, -0.6]} />
      {t >= 6.2 && t < 8.42 && (
        <div style={{position: 'absolute', left: W / 2, top: 632, transform: `translate(-50%,-50%) translateY(${132 * E.inCubic(inv(8.14, 8.4, t))}px)`, opacity: 1 - inv(8.18, 8.36, t), fontSize: 158, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, whiteSpace: 'pre', color: INK}}>
          {['is ', 'still '].map((w, i) => <span key={w} style={{display: 'inline-block', opacity: t >= w2[i] ? 1 : 0, transform: `translateY(${(1 - spring(t, w2[i], 240, 23)) * 80}px)`}}>{w}</span>)}
          <span style={{display: 'inline-block', opacity: t >= 6.64 ? 1 : 0, transform: `translateY(${(1 - spring(t, 6.64, 240, 23)) * 80}px)`}}>{[...'scattered'].map((l, i) => <span key={i} style={{display: 'inline-block', transform: scat(i), color: mix(VIO, INK, (t - 6.7 - i * 0.03) / 0.35)}}>{l}</span>)}</span>
        </div>
      )}
      <Piece i={0} t={t} t0={5.56} x={370} y={208} from={[760, 400]} rot={-5} w={540} app="files"><span style={T1}>Homepage design.pdf</span><span style={T2}>Shared by link, 3 versions</span></Piece>
      <Piece i={1} t={t} t0={5.86} x={1520} y={226} from={[1160, 400]} rot={4} w={625} app="chat"><span style={T1}>Can we make the logo bigger?</span><span style={T2}>Sent in a group chat</span></Piece>
      <Piece i={2} t={t} t0={6.5} x={350} y={866} from={[760, 700]} rot={5} w={520} app="mail"><span style={T1}>Re: Homepage design</span><span style={T2}>Buried in the inbox</span></Piece>
      <Piece i={3} t={t} t0={6.86} x={968} y={938} from={[960, 740]} rot={-3} w={540} app="task"><span style={{...T1, display: 'flex', alignItems: 'center', gap: 14}}><span style={{width: 34, height: 34, borderRadius: 9, boxShadow: 'inset 0 0 0 3px #B9B6D6', display: 'inline-block'}} />Finalize homepage copy</span></Piece>
      <Piece i={4} t={t} t0={7.2} x={1574} y={856} from={[1160, 700]} rot={-5} w={500} app="meet"><span style={T1}>Client check-in</span><span style={T2}>Another link to find</span></Piece>
    </>
  );
};
