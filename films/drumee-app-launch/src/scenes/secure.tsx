import React from 'react';
import {Lock} from 'lucide-react';
import {clamp, E, hash, inv, lerp, spring} from '../lib/motion';
import {Line, say, VIO} from '../lib/type';
import {H, W} from '../lib/cues';
import {OUT2, Rect} from './reveal';
const white = {wet: '#B7B1FF', dry: '#FFFFFF'};
const CODE = 'x7#Q9%f2&Kd8@Zw4$Lm6?Rt3!Vb5';
// The words themselves get encrypted, letter by letter, and close under a lock.
export const Trust: React.FC<{t: number; rect: Rect}> = ({t, rect}) => {
  const k = rect.w / W, o = 1 - inv(OUT2[0], OUT2[0] + 0.24, t), s = 'with their data', times = [41.54, 41.7, 42.04], q = spring(t, 42.94, 260, 20);
  let li = 0;
  return (
    <div style={{position: 'absolute', left: rect.w / 2 - W / 2, top: rect.h / 2 - H / 2, width: W, height: H, transform: `scale(${k})`, opacity: o}}>
      <Line t={t} words={say('Your clients trust you', [40.44, 40.66, 41.04, 41.4])} size={176} x={W / 2} y={612} {...white} />
      {t >= times[0] && (
        <div style={{position: 'absolute', left: W / 2, top: 806, transform: `translate(-50%,-50%) scaleX(${lerp(1, 0.55, q)})`, opacity: 1 - clamp(q * 2.4), fontSize: 176, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, whiteSpace: 'pre', color: '#fff'}}>
          {s.split(' ').map((w, i) => (
            <span key={w} style={{display: 'inline-block', whiteSpace: 'pre', opacity: t >= times[i] ? 1 : 0, transform: `translateY(${(1 - spring(t, times[i], 240, 23)) * 88}px)`}}>
              {[...w].map((l, j) => { const n = li++, a = 42.42 + n * 0.028, on = t > a; const c = CODE[Math.floor(hash(n * 13 + Math.floor((t - a) * 22)) * CODE.length)]; return <span key={j} style={{display: 'inline-block', position: 'relative', width: on ? '0.62em' : undefined, textAlign: 'center', color: on ? '#C9C5FF' : '#fff'}}><span style={{opacity: on ? 0 : 1}}>{l}</span>{on && <span style={{position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%) scale(.84)'}}>{c}</span>}</span>; })}{i < 2 ? ' ' : ''}
            </span>
          ))}
        </div>
      )}
      {q > 0.01 && (
        <div style={{position: 'absolute', left: W / 2, top: 812, transform: `translate(-50%,-50%) scale(${lerp(0.7, 1, q)}, ${lerp(0.5, 1, q)})`, opacity: clamp(q * 2), height: 210, padding: '0 74px 0 58px', borderRadius: 105, background: '#fff', color: VIO, display: 'flex', alignItems: 'center', gap: 34, fontSize: 142, fontWeight: 620, letterSpacing: '-0.045em', lineHeight: 1}}>
          <Lock size={112} strokeWidth={2.5} style={{transform: `translateY(${(1 - spring(t, 43.02, 300, 14)) * -30}px)`}} />Encrypted
        </div>
      )}
    </div>
  );
};
void E;
