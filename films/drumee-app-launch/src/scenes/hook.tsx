import React from 'react';
import {Check, Video} from 'lucide-react';
import {clamp, E, hash, inv, lerp, mix, spring, track, tw} from '../lib/motion';
import {INK, Line, say, VIO} from '../lib/type';
import {DROP, H, W} from '../lib/cues';
import {C, Face, Glyph} from '../ui/kit';

const P = 152, S = 130, APPS = ['chat', 'files', 'mail', 'task', 'meet'] as const;
const FLIP = (r: number) => 2.6 + r * 0.165;             // one app after another becomes twelve paid seats
const HIT: [number, number] = [960, 610];

export const SeatFace: React.FC<{s: number; bg: string; children: React.ReactNode; sh?: number}> = ({s, bg, children, sh = 1}) => (
  <div style={{position: 'absolute', left: -s / 2, top: -s / 2, width: s, height: s, borderRadius: s * 0.25, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: sh ? `0 ${s * 0.07}px ${s * 0.16}px rgba(40,32,110,${0.13 * sh})` : undefined}}>{children}</div>
);

// 12 people, then 12 x 5, then 60 seats on the bill.
export const Seats: React.FC<{t: number}> = ({t}) => {
  if (t > DROP + 0.5) return null;
  const s = track(t, [[0, 1], [1.4, 0.8], [2.5, 1], [4.5, 1.34]], 90, 17), cy = track(t, [[0, 1015], [1.4, 672], [2.5, 830], [4.5, 540]], 90, 17), rx = track(t, [[0, 0], [2.5, 54], [4.5, 0]], 70, 16);
  const fade = tw(t, 4.5, 5.2, E.outCubic), h = t - DROP;
  return (
    <div style={{position: 'absolute', left: W / 2, top: cy, transform: `perspective(1500px) rotateX(${rx}deg) scale(${s})`, transformStyle: 'preserve-3d'}}>
      {APPS.map((a, r) => Array.from({length: 12}, (_, c) => {
        const born = r ? 1.4 + r * 0.075 + Math.abs(c - 5.5) * 0.006 : -0.42 + c * 0.03, q = spring(t, born, 260, r ? 21 : 17);
        if (q <= 0.01) return null;
        let x = (c - 5.5) * P, y = -304 + P * (r ? r - 1 + q : 0), z = 0;
        const f = inv(FLIP(r) + c * 0.012, FLIP(r) + c * 0.012 + 0.26, t), e = E.inOutCubic(f);
        z += 90 * Math.sin(Math.PI * f);
        const app = spring(t, 1.42 + r * 0.05 + c * 0.012, 320, 20);
        // the landing sends a wave through the floor
        const d = Math.hypot(x, y - 60), wv = h > 0 ? Math.max(0, h - d / 4200) : 0;
        if (wv > 0) { const u = 1 - Math.exp(-7 * wv); x += (x / (d + 60)) * 900 * u; y += ((y - 60) / (d + 60)) * 900 * u; }
        const back = e > 0.5, ink = mix('#17142F', '#D9D6F3', fade), op = lerp(1, 0.55, fade);
        return (
          <div key={`${r}-${c}`} style={{position: 'absolute', left: 0, top: 0, opacity: op * (r ? clamp(q * 3) : 1), transform: `translate3d(${x}px,${y}px,${z}px) scale(${r ? 1 : lerp(0.3, 1, q)}) scaleY(${Math.max(0.02, Math.abs(Math.cos(e * Math.PI)))})`}}>
            {!back ? (
              <SeatFace s={S} bg="#fff">
                <div style={{position: 'absolute', transform: `scale(${1 - app})`, opacity: 1 - app}}><Glyph n="person" s={74} c={C.ind} /></div>
                <div style={{position: 'absolute', transform: `scale(${app})`}}><Glyph n={a} s={62} c="#6B6890" /></div>
              </SeatFace>
            ) : (
              <div><SeatFace s={S} bg={ink} sh={1 - fade}><span style={{color: '#fff', fontSize: 72, fontWeight: 600, letterSpacing: '-0.04em', opacity: 1 - fade}}>$</span></SeatFace></div>
            )}
          </div>
        );
      }))}
    </div>
  );
};

// The pieces of one client project, each in a different app. They come back inside Drumee later.
const Piece: React.FC<{t: number; t0: number; x: number; y: number; from: [number, number]; rot: number; w: number; app: (typeof APPS)[number]; children: React.ReactNode; i: number}> = ({t, t0, x, y, from, rot, w, app, children, i}) => {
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
  const n = 12 * Math.max(1, Math.min(5, 1 + Math.floor((t - FLIP(0)) / 0.165 + 0.0001)));
  const u = track(t, [[0, 0], [1.25, 1]], 130, 19), sz = lerp(280, 168, u), jump = Math.max(...[0, 1, 2, 3, 4].map((r) => { const q = t - FLIP(r); return q < 0 ? 0 : Math.exp(-14 * q); }));
  const out = E.inCubic(inv(4.42, 4.68, t)), sc = '#17142F';
  const scat = (i: number) => { const p = E.outCubic(inv(6.85, 8.3, t)); return `translate(${(hash(i) - 0.35) * 46 * p + (i - 4) * 9 * p}px,${(hash(i + 20) - 0.5) * 120 * p}px) rotate(${(hash(i + 40) - 0.5) * 46 * p}deg)`; };
  return (
    <>
      <Seats t={t} />
      {t < 2.55 && (
        <div style={{position: 'absolute', left: W / 2, top: lerp(430, 178, u), transform: `translate(-50%,-50%) translateY(${-260 * E.inCubic(inv(2.3, 2.55, t))}px)`, opacity: 1 - inv(2.4, 2.54, t), fontSize: sz, fontWeight: 620, letterSpacing: '-0.05em', color: INK, whiteSpace: 'nowrap', lineHeight: 1, display: 'flex', gap: '0.24em'}}>
          <span>12 people</span>
          {t >= 1.25 && <span style={{display: 'inline-block', width: `${lerp(0, 3.62, spring(t, 1.25, 260, 26))}em`}}><span style={{display: 'inline-block', transform: `translateX(${(1 - spring(t, 1.25, 240, 21)) * 1.6}em)`, opacity: clamp((t - 1.25) / 0.05)}}><span style={{color: '#8E8CB4'}}>×</span> 5 apps</span></span>}
        </div>
      )}
      {t >= 2.36 && t < 4.7 && (
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${-240 * out}px)`, opacity: 1 - inv(0.2, 0.9, out)}}>
          <Line t={t} words={say('You pay for', [2.38, 2.6, 2.84])} size={92} x={W / 2} y={116} dry="#5D5B7D" wet="#5D5B7D" />
          <div style={{position: 'absolute', left: 694, top: 320, transform: `translate(-100%,-50%) scale(${1 + 0.13 * jump})`, transformOrigin: '60% 70%', fontSize: 350, fontWeight: 660, letterSpacing: '-0.06em', color: sc, lineHeight: 1, opacity: t >= 2.5 ? 1 : 0, fontVariantNumeric: 'tabular-nums'}}>{n}</div>
          <Line t={t} words={[{w: 'seats', t: 3.6}]} size={350} x={750} y={320} align="left" weight={660} wet={sc} dry={sc} rise={0.35} />
        </div>
      )}
      <Line t={t} words={say('Your client work', [5.02, 5.28, 5.64])} size={158} x={W / 2} y={462} out={8.12} outDir={[0, -0.6]} />
      {t >= 5.9 && t < 8.4 && (
        <div style={{position: 'absolute', left: W / 2, top: 632, transform: `translate(-50%,-50%) translateY(${132 * E.inCubic(inv(8.12, 8.38, t))}px)`, opacity: 1 - inv(8.16, 8.34, t), fontSize: 158, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, whiteSpace: 'pre', color: INK}}>
          {['is ', 'still '].map((w, i) => <span key={w} style={{display: 'inline-block', opacity: t >= [5.92, 6.2][i] ? 1 : 0, transform: `translateY(${(1 - spring(t, [5.92, 6.2][i], 240, 23)) * 80}px)`}}>{w}</span>)}
          <span style={{display: 'inline-block', opacity: t >= 6.54 ? 1 : 0, transform: `translateY(${(1 - spring(t, 6.54, 240, 23)) * 80}px)`}}>{[...'scattered'].map((l, i) => <span key={i} style={{display: 'inline-block', transform: scat(i), color: mix(VIO, INK, (t - 6.6 - i * 0.03) / 0.35)}}>{l}</span>)}</span>
        </div>
      )}
      <Piece i={0} t={t} t0={5.3} x={370} y={208} from={[560, 330]} rot={-5} w={540} app="files"><span style={T1}>Homepage design.pdf</span><span style={T2}>Shared by link, 3 versions</span></Piece>
      <Piece i={1} t={t} t0={5.66} x={1520} y={226} from={[1360, 330]} rot={4} w={625} app="chat"><span style={T1}>Can we make the logo bigger?</span><span style={T2}>Sent in a group chat</span></Piece>
      <Piece i={2} t={t} t0={6.2} x={350} y={866} from={[560, 740]} rot={5} w={520} app="mail"><span style={T1}>Re: Homepage design</span><span style={T2}>Buried in the inbox</span></Piece>
      <Piece i={3} t={t} t0={6.56} x={968} y={938} from={[960, 740]} rot={-3} w={540} app="task"><span style={{...T1, display: 'flex', alignItems: 'center', gap: 14}}><span style={{width: 34, height: 34, borderRadius: 9, boxShadow: 'inset 0 0 0 3px #B9B6D6', display: 'inline-block'}} />Finalize homepage copy</span></Piece>
      <Piece i={4} t={t} t0={6.98} x={1574} y={856} from={[1360, 740]} rot={-5} w={500} app="meet"><span style={T1}>Client check-in</span><span style={T2}>Another link to find</span></Piece>
    </>
  );
};
export {HIT, Check, Video, Face, P, S};
