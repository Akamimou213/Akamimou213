import React from 'react';
import {clamp, E, inv, mix, spring} from './motion';

export const INK = '#0F0D26', VIO = '#5950FF', IND = '#433CC5', LAV = '#C9C5FF';
export type Word = {w: string; t: number; c?: string};

// A line of large type. A word is solid on its first frame, then rises into place;
// its colour arrives as violet and dries to ink from left to right.
export const Line: React.FC<{
  t: number; words: Word[]; size: number; x: number; y: number; align?: 'left' | 'center' | 'right';
  out?: number; od?: number; outDir?: [number, number]; wet?: string; dry?: string; weight?: number; rise?: number; z?: number; style?: React.CSSProperties;
}> = ({t, words, size, x, y, align = 'center', out, od = 0.26, outDir = [0, -1], wet = VIO, dry = INK, weight = 600, rise = 0.5, z, style}) => {
  if (t < words[0].t - 0.02 || (out !== undefined && t > out + od)) return null;
  const o = out === undefined ? 0 : E.inCubic(inv(out, out + od, t));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(${align === 'center' ? -50 : align === 'right' ? -100 : 0}%,-50%) translate(${outDir[0] * o * 220}px,${outDir[1] * o * 220}px)`, whiteSpace: 'nowrap', fontSize: size, fontWeight: weight, letterSpacing: '-0.045em', lineHeight: 1, opacity: 1 - inv(0.25, 0.95, o), filter: o > 0.02 ? `blur(${o * 10}px)` : undefined, zIndex: z, ...style}}>
      {words.map((q, i) => {
        const p = spring(t, q.t, 240, 23), on = t >= q.t - 0.001;
        const L = [...q.w];
        return (
          <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: on ? 1 : 0, transform: `translateY(${(1 - p) * rise * size}px) rotate(${(1 - p) * 3}deg)`, transformOrigin: '0% 100%'}}>
            {L.map((l, j) => (
              <span key={j} style={{color: q.c ?? mix(wet, dry, clamp((t - q.t - 0.16 - j * 0.028) / 0.34))}}>{l}</span>
            ))}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};
// 'text' at time t: words split and staggered; pass exact times when the voice sets them.
export const say = (s: string, t: number | number[], gap = 0.07, colour?: Record<string, string>): Word[] =>
  s.split(' ').map((w, i) => ({w, t: Array.isArray(t) ? t[i] : t + i * gap, c: colour?.[w]}));
