import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, E, inv, lerp, ring} from './motion';

// The official mark is 61 x 50 units. The baked picture carries 7 units of margin on each side.
const PW = 75, PH = 64, U = 61;
export type Pose = {x: number; y: number; w: number; sq?: number; rot?: number; look?: [number, number]; blink?: number; outline?: number; flat?: number; shadow?: number; opacity?: number};

// x is the centre, y is the ground under its feet, w is its width.
export const Mascot: React.FC<Pose> = ({x, y, w, sq = 0, rot = 0, look = [0, 0], blink = 0, outline = 0, flat = 0, shadow = 0, opacity = 1}) => {
  const k = w / U, sx = 1 + sq * 0.55, sy = 1 - sq;
  const eye = (cx: number, top: number, key: number) => {
    const h = 15.5 * (1 - 0.92 * blink), ex = look[0] * 5, ey = look[1] * 4.2, near = 1 - 0.12 * Math.abs(look[0]);
    return <div key={key} style={{position: 'absolute', left: (cx - 4.16 * near + 7 + ex) * k, top: (top + 7.75 - h / 2 + 7 + ey) * k, width: 8.32 * near * k, height: h * k, borderRadius: 4.16 * k, background: '#fff'}} />;
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity}}>
      {shadow > 0.01 && <div style={{position: 'absolute', left: x - w * 0.42, top: y - w * 0.05, width: w * 0.84, height: w * 0.1, borderRadius: '50%', background: 'rgba(38,28,120,.34)', filter: `blur(${w * 0.03}px)`, opacity: shadow}} />}
      <div style={{position: 'absolute', left: x - (PW / 2) * k, top: y - 57 * k, width: PW * k, height: PH * k, transformOrigin: `50% ${(57 / PH) * 100}%`, transform: `rotate(${rot}deg) scale(${sx},${sy})`}}>
        {outline > 0.01 && <Img src={staticFile('brand/mascot-outline.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: outline}} />}
        <Img src={staticFile('brand/mascot.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 1}} />
        {flat > 0.001 && <Img src={staticFile('brand/mascot-flat.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: flat}} />}
        {eye(32.18, 13.75, 0)}
        {eye(43.56, 13.85, 1)}
      </div>
    </div>
  );
};

// A chain of jumps. Each jump lands at `t` after `d` seconds in the air; the landing squashes, the take-off crouches.
export type Hop = {t: number; d: number; x: number; y: number; w: number; arc: number; hit?: number; e?: (u: number) => number};
export const hops = (t: number, chain: Hop[]): Pose & {air: number} => {
  let i = 0;
  while (i < chain.length - 1 && t >= chain[i + 1].t - chain[i + 1].d) i++;
  const h = chain[i], p = chain[Math.max(0, i - 1)], n = chain[i + 1];
  const u = h.d > 0 ? clamp((t - (h.t - h.d)) / h.d) : 1;
  const e = h.e ? h.e(u) : u;
  const x = lerp(p.x, h.x, i ? e : 1), w = lerp(p.w, h.w, i ? E.inOutCubic(u) : 1);
  const y = (i ? lerp(p.y, h.y, e) : h.y) - (i ? h.arc * 4 * u * (1 - u) : 0);
  const amp = h.hit ?? 0.22;
  let sq = ring(t, h.t, amp, 22, 8.5);
  // the crouch before a jump carries over into the first frames of the air, so the shape never pops
  const crouch = (off: number) => 0.2 * Math.sin(Math.PI * inv(off - 0.16, off + 0.05, t));
  if (n) sq += crouch(n.t - n.d);
  if (i) sq += crouch(h.t - h.d);
  const vy = i && u > 0 && u < 1 ? (h.y - p.y - h.arc * 4 * (1 - 2 * u)) / h.d : 0;
  if (u > 0 && u < 1 && i) sq -= clamp(Math.abs(vy) / 9000, 0, 0.2) * inv(0, 0.05, t - (h.t - h.d));
  const vx = i && u > 0 && u < 1 ? (h.x - p.x) / h.d : 0;
  return {x, y, w, sq, rot: clamp(vx / 160, -16, 16) * Math.sin(Math.PI * u), air: i ? 4 * u * (1 - u) : 0};
};
export const blinkAt = (t: number, times: number[]) => Math.max(0, ...times.map((b) => Math.sin(Math.PI * inv(b, b + 0.16, t))));
