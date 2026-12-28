import React from 'react';
import {clamp} from '../lib/motion';
import {PH, PW} from './kit';

export type Rig = {x: number; y: number; s: number; rx?: number; ry?: number; rz?: number; w?: number; h?: number; r?: number; bezel?: number; blur?: number; o?: number};
export const PERSP = 2600, ZOOM = 2;
// Where a point of the screen (in points) lands on the 1920 x 1080 frame.
export const project = (g: Rig, px: number, py: number, pz = 0): [number, number, number] => {
  const D = Math.PI / 180; let x = (px - PW / 2) * g.s, y = (py - PH / 2) * g.s, z = pz * g.s;
  const a = (g.rz ?? 0) * D, b = (g.ry ?? 0) * D, c = (g.rx ?? 0) * D;
  [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [y, z] = [y * Math.cos(c) - z * Math.sin(c), y * Math.sin(c) + z * Math.cos(c)];
  const k = PERSP / (PERSP - z);
  return [g.x + x * k, g.y + y * k, k];
};
// A phone that faces the viewer needs no 3D layer; the browser paints it in one go.
const flat = (g: Rig) => Math.abs(g.rx ?? 0) < 0.02 && Math.abs(g.ry ?? 0) < 0.02;
export const rigCss = (g: Rig): React.CSSProperties => flat(g) ? {position: 'absolute', left: g.x, top: g.y, width: 0, height: 0, transform: Math.abs(g.rz ?? 0) < 0.02 ? undefined : `rotate(${g.rz}deg)`, filter: g.blur && g.blur > 0.05 ? `blur(${g.blur}px)` : undefined, opacity: g.o} : ({position: 'absolute', left: g.x, top: g.y, width: 0, height: 0, transform: `perspective(${PERSP}px) rotateX(${g.rx ?? 0}deg) rotateY(${g.ry ?? 0}deg) rotateZ(${g.rz ?? 0}deg)`, transformStyle: 'preserve-3d', filter: g.blur && g.blur > 0.05 ? `blur(${g.blur}px)` : undefined, opacity: g.o});

// The screen can be any size: during a pull-out the whole frame shrinks into it.
export const Phone: React.FC<{g: Rig; children: React.ReactNode; under?: React.ReactNode; bg?: string; raw?: boolean; over?: React.ReactNode}> = ({g, children, under, bg = '#fff', raw, over}) => {
  const w = g.w ?? PW * g.s, h = g.h ?? PH * g.s, r = g.r ?? 56 * g.s, b = (g.bezel ?? 1) * 11 * g.s, m = (g.bezel ?? 1) * 3.2 * g.s;
  return (
    <div style={rigCss(g)}>
      <div style={{position: 'absolute', left: -w / 2 - b - m, top: -h / 2 - b - m, width: w + 2 * (b + m), height: h + 2 * (b + m), borderRadius: r + b + m, background: 'linear-gradient(115deg,#C9C9D2 0%,#7E7E8A 16%,#B9B9C4 34%,#6E6E7A 60%,#CFCFD8 84%,#85858F 100%)', boxShadow: `0 ${50 * g.s}px ${90 * g.s}px rgba(44,34,130,.26), 0 ${14 * g.s}px ${26 * g.s}px rgba(44,34,130,.16)`}} />
      {[[-1, 150, 28], [-1, 205, 54], [-1, 272, 54], [1, 232, 88]].map(([side, y, l], i) => <div key={i} style={{position: 'absolute', left: side < 0 ? -w / 2 - b - m - 2.4 * g.s : w / 2 + b + m - 0.8 * g.s, top: -h / 2 + y * g.s, width: 3.2 * g.s, height: l * g.s, borderRadius: 2 * g.s, background: '#7B7B87', opacity: clamp((g.bezel ?? 1) * 2 - 1)}} />)}
      <div style={{position: 'absolute', left: -w / 2 - b, top: -h / 2 - b, width: w + 2 * b, height: h + 2 * b, borderRadius: r + b, background: '#08080B'}} />
      <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: r, overflow: 'hidden', background: bg}}>
        {under}
        {raw ? children : <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, zoom: ZOOM, transform: `scale(${g.s / ZOOM})`, transformOrigin: '0 0'} as React.CSSProperties}>{children}</div>}
      </div>
      {over && <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: PW, height: PH, transform: `scale3d(${g.s},${g.s},${g.s})`, transformOrigin: '0 0', transformStyle: 'preserve-3d'}}>{over}</div>}
    </div>
  );
};

// Interface drawn at double size and scaled down, so it stays sharp at any zoom.
export const Sharp: React.FC<{x: number; y: number; k: number; w?: number; h?: number; rot?: number; o?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, k, w, h, rot = 0, o = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: o, transform: `scale(${k / ZOOM}) rotate(${rot}deg)`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, zoom: ZOOM, ...style} as React.CSSProperties}>{children}</div>
  </div>
);
