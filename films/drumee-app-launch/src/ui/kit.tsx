import React from 'react';
import {Img, staticFile} from 'remotion';
import {ArrowLeft, Bold, ChevronDown, Ellipsis, EllipsisVertical, House, Mic, Paperclip, Search, SendHorizontal, Smile} from 'lucide-react';
import {clamp, lerp, spring, track} from '../lib/motion';

// The Drumee app, version 2.3, rebuilt from its App Store screens. Units are points: 402 x 872.
export const PW = 402, PH = 872;
export const C = {ink: '#101014', mute: '#5D5B7D', soft: '#8E8CA8', ind: '#433CC5', vio: '#5950FF', line: '#E1E0EB', tile: '#F4F5F6', chat: '#F4F5F6', w: '#7E22CE', mine: '#FFB3A8', high: '#E8A13B', med: '#6EA2F5', low: '#4FB286', red: '#DC2626', lav: '#F3F1FF'};

export const Box: React.FC<{x: number; y: number; w: number; h: number; r?: number; bg?: string; b?: string; bw?: number; sh?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, r = 0, bg, b, bw = 1, sh, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, background: bg, boxShadow: [b ? `inset 0 0 0 ${bw}px ${b}` : '', sh ?? ''].filter(Boolean).join(',') || undefined, ...style}}>{children}</div>
);
export const Txt: React.FC<{x: number; y: number; s: number; w?: number; c?: string; a?: 'left' | 'center' | 'right'; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s, w = 450, c = C.ink, a = 'left', children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(${a === 'center' ? -50 : a === 'right' ? -100 : 0}%,-50%)`, fontSize: s, fontWeight: w, color: c, whiteSpace: 'nowrap', letterSpacing: '-0.012em', lineHeight: 1.2, ...style}}>{children}</div>
);
export const At: React.FC<{x: number; y: number; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, s = 1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, lineHeight: 0, ...style}}>{children}</div>
);
export const Face: React.FC<{n: 'julie' | 'lucas' | 'brenda' | 'AR'; x: number; y: number; d: number; ring?: string}> = ({n, x, y, d, ring}) => (
  <div style={{position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: d / 2, overflow: 'hidden', background: n === 'AR' ? '#B4530A' : '#ddd', boxShadow: ring ? `0 0 0 ${d * 0.07}px ${ring}` : undefined}}>
    {n === 'AR' ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 650, fontSize: d * 0.4}}>AR</div>
      : <Img src={staticFile(`app/${n}.jpg`)} style={{position: 'absolute', width: '100%', height: '106%', objectFit: 'cover', objectPosition: n === 'lucas' ? '58% 30%' : '50% 30%'}} />}
  </div>
);
export const Status: React.FC<{c?: string}> = ({c = '#000'}) => (
  <>
    <Txt x={72} y={30} s={17} w={620} c={c} a="center">9:41</Txt>
    <Box x={135} y={11} w={131} h={39} r={20} bg="#000" />
    <svg style={{position: 'absolute', left: 283, top: 22}} width={92} height={17} viewBox="0 0 92 17">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={1 + i * 5.6} y={10.5 - i * 2.6} width={3.8} height={4.8 + i * 2.6} rx={1.2} fill={c} />)}
      <path d="M31 6.2a13 13 0 0 1 18 0M34.2 9.6a8.4 8.4 0 0 1 11.6 0" stroke={c} strokeWidth={2.6} fill="none" /><path d="M40 15.6l-3.6-3.8a5.2 5.2 0 0 1 7.2 0z" fill={c} />
      <rect x={57} y={1.6} width={27} height={13.6} rx={4.4} fill={c} /><rect x={85.4} y={6} width={1.8} height={4.8} rx={0.9} fill={c} />
    </svg>
  </>
);
export const Round: React.FC<{x: number; y: number; children: React.ReactNode; dark?: boolean}> = ({x, y, children, dark}) => (
  <Box x={x - 20.5} y={y - 20.5} w={41} h={41} r={20.5} bg={dark ? '#3A3A3F' : C.tile} b={dark ? undefined : C.line}><At x={20.5} y={20.5}>{children}</At></Box>
);
export const W: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 37}) => (
  <Box x={x} y={y} w={s} h={s} r={s * 0.24} bg={C.w}><Txt x={s / 2} y={s / 2} s={s * 0.44} w={480} c="#fff" a="center">W</Txt></Box>
);
export const Header: React.FC<{title?: string; sub?: string; back?: boolean; dots?: boolean; k?: number}> = ({title = 'Website Redesign', sub = 'External', back, dots, k = 1}) => (
  <Box x={0} y={0} w={PW} h={122} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}>
    <Status />
    <Round x={36.5} y={91}>{back ? <ArrowLeft size={18} color="#3F3D56" strokeWidth={2} /> : <House size={18} color="#3F3D56" strokeWidth={1.8} />}</Round>
    <W x={back ? 65 : 70} y={72.5} />
    <Txt x={back ? 112 : 116.5} y={82} s={17} w={620}>{title.slice(0, Math.round(title.length * k))}</Txt>
    <Txt x={back ? 112 : 116.5} y={101} s={12.6} c={C.mute}>{sub}</Txt>
    {!back && <At x={270} y={91}><ChevronDown size={14} color="#3F3D56" strokeWidth={2} /></At>}
    <Round x={315.5} y={91}><Search size={18} color="#3F3D56" strokeWidth={2} /></Round>
    <Round x={365} y={91}>{dots ? <EllipsisVertical size={19} color="#3F3D56" strokeWidth={2.4} /> : <Ellipsis size={19} color="#3F3D56" strokeWidth={2.4} />}</Round>
  </Box>
);

export const Glyph: React.FC<{n: 'files' | 'chat' | 'task' | 'meet' | 'more' | 'mail' | 'doc' | 'folder' | 'person'; s: number; c: string; k?: string}> = ({n, s, c, k = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{display: 'block'}}>
    {(n === 'files' || n === 'doc') && <><path d="M6.6 1.8h7v5.4a1.9 1.9 0 0 0 1.9 1.9h5v10.3a2.8 2.8 0 0 1-2.8 2.8H6.6a2.8 2.8 0 0 1-2.8-2.8V4.6a2.8 2.8 0 0 1 2.8-2.8z" fill={c} /><path d="M15.4 2l5 5.2h-4a1 1 0 0 1-1-1z" fill={c} /><path d="M8 9h2.6M8 13h8M8 17h8" stroke={k} strokeWidth={1.9} strokeLinecap="round" /></>}
    {n === 'chat' && <><path d="M12 2a10 10 0 1 1-4.6 18.9L2.6 22l1.2-4.6A10 10 0 0 1 12 2z" fill={c} />{[7.8, 12, 16.2].map((x) => <circle key={x} cx={x} cy={12} r={1.35} fill={k} />)}</>}
    {n === 'task' && <><path d="M9.6 2h9.8A2.6 2.6 0 0 1 22 4.6v9.2a2.6 2.6 0 0 1-2.6 2.6h-.6V8.4a3 3 0 0 0-3-3H7V4.6A2.6 2.6 0 0 1 9.6 2z" fill={c} /><rect x={2} y={7.2} width={15.2} height={14.8} rx={2.8} fill={c} /><path d="M6 14.6l2.6 2.6 4.8-5" stroke={k} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}
    {n === 'meet' && <><rect x={1.4} y={5} width={14.6} height={14} rx={3} fill={c} /><path d="M17 10.6l4-2.9c.7-.5 1.6 0 1.6.8v7c0 .8-.9 1.300-1.600.8l-4-2.900z" fill={c} /></>}
    {n === 'more' && [[2.4, 2.4], [13.2, 2.4], [2.4, 13.2], [13.2, 13.2]].map(([x, y], i) => <rect key={i} x={x} y={y} width={8.6} height={8.6} rx={2} fill={c} />)}
    {n === 'mail' && <><rect x={1.6} y={4} width={20.800} height={16.200} rx={3.200} fill={c} /><path d="M5 8.400l7 5 7-5" stroke={k} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}
    {n === 'folder' && <path d="M2 6.200A2.200 2.200 0 0 1 4.200 4h4.700c.6 0 1.200.25 1.600.7l1.600 1.700h7.700A2.200 2.200 0 0 1 22 8.600v9.200a2.200 2.200 0 0 1-2.200 2.200H4.200A2.200 2.200 0 0 1 2 17.800z" fill={c} />}
    {n === 'person' && <><circle cx={12} cy={7.600} r={4.700} fill={c} /><path d="M2.800 21.600c.4-5 4.200-7.600 9.200-7.600s8.800 2.600 9.200 7.600c0 .5-.4.9-.9.9H3.700c-.5 0-.9-.4-.9-.9z" fill={c} /></>}
  </svg>
);

const TAB: ['files' | 'chat' | 'task' | 'meet' | 'more', string, number][] = [['files', 'Files', 54], ['chat', 'Chat', 126], ['task', 'Task', 202], ['meet', 'Meet', 273], ['more', 'More', 345]];
export const TABX = TAB.map((q) => q[2]);
// keys: which tab is active from when. born: when each tool gives a small jump.
export const TabBar: React.FC<{t: number; keys: [number, number][]; born?: number[]}> = ({t, keys, born}) => {
  const xs = keys.map(([a, i]) => [a, TABX[i]] as [number, number]);
  const l = track(t, xs, 260, 27), r = track(t, xs, 190, 21), a = Math.min(l, r) - 34, b = Math.max(l, r) + 34;
  const cur = keys.filter((k) => t >= k[0]).pop()?.[1] ?? keys[0][1];
  return (
    <Box x={16.5} y={778} w={369} h={58} r={29} bg="#fff" b={C.line} sh="0 6px 18px rgba(30,24,80,.13)">
      {<Box x={a - 16.5} y={5} w={b - a} h={48} r={24} bg="#EFEFF2" />}
      <Box x={148} y={13} w={1} h={32} bg="#CFD0DC" />
      {TAB.map(([n, s, x], i) => {
        const q = born && t > born[i] ? 1 + 0.42 * Math.sin(Math.PI * clamp((t - born[i]) / 0.3)) * Math.exp(-2 * (t - born[i])) : 1;
        return (
          <React.Fragment key={n}>
            <At x={x - 16.5} y={20.5} s={q}><Glyph n={n} s={20} c={i === cur ? C.vio : C.mute} /></At>
            <Txt x={x - 16.5} y={40.5} s={12.2} w={480} c={i === cur ? C.vio : C.mute} a="center" style={{opacity: clamp(q)}}>{s}</Txt>
          </React.Fragment>
        );
      })}
    </Box>
  );
};
export const Composer: React.FC = () => (
  <Box x={0} y={774} w={PW} h={98} bg="#fff" style={{boxShadow: `inset 0 1px 0 ${C.line}`}}>
    <At x={35} y={29}><Paperclip size={19} color="#3F3D56" strokeWidth={2} /></At><At x={75.500} y={29}><Mic size={19} color="#3F3D56" strokeWidth={2} /></At>
    <Box x={98.500} y={10.500} w={164} h={37} r={9} bg="#fff" b={C.line}><Txt x={13} y={18.500} s={13.400} c={C.mute}>Message # General</Txt></Box>
    <At x={285.500} y={29}><Bold size={18} color="#3F3D56" strokeWidth={2.200} /></At><At x={326} y={29}><Smile size={20} color="#3F3D56" strokeWidth={2} /></At>
    <Box x={349} y={10.500} w={37} h={37} r={9} bg={C.ind}><At x={18.500} y={18.500}><SendHorizontal size={18} color="#fff" strokeWidth={2.200} /></At></Box>
  </Box>
);
export const pill = (s: string, bg: string, c = '#fff', dot?: string): React.ReactNode => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 15px', borderRadius: 16, background: bg, color: c, fontSize: 12.600, fontWeight: 480, whiteSpace: 'nowrap'}}>{dot && <span style={{width: 8, height: 8, borderRadius: 4, background: dot}} />}{s}</div>
);
export {lerp};
