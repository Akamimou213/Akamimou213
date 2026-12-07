// Drumee ads brand kit (hero-film look). Every ad imports from here so spacing, type and CTA stay identical.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Img, staticFile } from 'remotion';

// ---------------------------------------------------------------- tokens
export const P = {
  ground: '#FFFFFF', ink: '#14123A', ink2: '#3A3754', grey: '#6E6B86', line: '#ECEBF3',
  violet: '#5951FF', indigo: '#433CC6', deep: '#2F2B99', lilac: '#F1F0FF', lilac2: '#B2ADFF', white: '#FFFFFF',
  doc: '#2F6FE4',
  tiles: {   // hero-film app tiles (docs/hero-style.md)
    files: ['#5951FF', '#433CC6'], chat: ['#8B3FE0', '#6A2BC4'], tasks: ['#22A05A', '#17804A'],
    meetings: ['#E0662A', '#C24E16'], docs: ['#3F7BF0', '#2A5ED0'],
  },
};
export const SANS = '"Geist", sans-serif';
export const W = 1080, H = 1920;
export const X0 = 104, X1 = 944;            // shared left/right edges
export const CTA_Y = 1336;                  // sticky CTA centre (Iris round 2)

// ---------------------------------------------------------------- motion (same physics as the canvas films, so timings port 1:1)
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function spring(t: number, k = 170, d = 20) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(k), z = d / (2 * w0);
  if (z >= 1) return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  const wd = w0 * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t));
}

// ---------------------------------------------------------------- fonts: block rendering until Geist is loaded
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const f = new FontFace('Geist', `url(${staticFile('geist-latin-wght-normal-Dm3htQBi.woff2')})`, { weight: '100 900' });
    f.load().then(ff => { (document.fonts as any).add(ff); continueRender(h); });
  }, [h]);
};

// ---------------------------------------------------------------- text: (x, y) is the left/centre point of the line, like the canvas films
type TextProps = { x: number; y: number; px: number; wt?: number; col?: string; ls?: number; align?: 'left' | 'center'; children: React.ReactNode };
export const Text: React.FC<TextProps> = ({ x, y, px, wt = 500, col = P.ink, ls = -.02, align = 'left', children }) => (
  <div style={{
    position: 'absolute', top: y - px / 2, height: px, lineHeight: `${px}px`, whiteSpace: 'nowrap',
    left: align === 'center' ? x - 2000 : x, width: align === 'center' ? 4000 : undefined, textAlign: align,
    fontFamily: SANS, fontSize: px, fontWeight: wt, color: col, letterSpacing: `${ls * px}px`,
  }}>{children}</div>
);

// one line, with one highlighted phrase in violet (bold)
export const HiLine: React.FC<Omit<TextProps, 'children'> & { s: string; hi: string; hiCol?: string }> = ({ s, hi, hiCol = P.violet, wt = 700, ...p }) => {
  const i = hi ? s.indexOf(hi) : -1;
  if (i < 0) return <Text {...p} wt={wt}>{s}</Text>;
  return <Text {...p} wt={wt}>{s.slice(0, i)}<span style={{ color: hiCol, fontWeight: Math.max(wt, 700) }}>{hi}</span>{s.slice(i + hi.length)}</Text>;
};

// big headline: lines stacked at 0.96 x size, the `hi` phrase in violet
export const Headline: React.FC<{ lines: string[]; hi: string; x?: number; y: number; px?: number }> = ({ lines, hi, x = X0 - 6, y, px = 128 }) => (
  <>{lines.map((s, k) => <HiLine key={k} s={s} hi={hi} x={x} y={y + k * px * .96} px={px} wt={700} ls={-.045} />)}</>
);

// ---------------------------------------------------------------- ground: white, two drifting lilac orbs, dot grid seen through them
export const Ground: React.FC<{ t: number; dur: number }> = ({ t, dur }) => {
  const p = Math.PI * 2 * t / dur;
  const o1 = [W * (.18 + .05 * Math.sin(p)), H * (.12 + .02 * Math.cos(p))], o2 = [W * (.88 + .04 * Math.cos(p)), H * (.68 + .03 * Math.sin(p))];
  const orb = ([x, y]: number[], r: number, a: number) =>
    `radial-gradient(circle ${r}px at ${x}px ${y}px, rgba(178,173,255,${a}) 0%, rgba(200,197,255,${a * .35}) 55%, rgba(255,255,255,0) 100%)`;
  const dots = 'radial-gradient(circle 1.5px at 15px 15px, rgba(89,81,255,.13) 99%, transparent 100%)';
  const hole = ([x, y]: number[], r: number) => `radial-gradient(circle ${r}px at ${x}px ${y}px, #000 99.5%, transparent 100%)`;
  return (
    <AbsoluteFill style={{ background: P.ground }}>
      <AbsoluteFill style={{ background: `${orb(o2, 640, .5)}, ${orb(o1, 560, .55)}` }} />
      <AbsoluteFill style={{ opacity: .55, backgroundImage: dots, backgroundSize: '30px 30px',
        WebkitMaskImage: `${hole(o1, 380)}, ${hole(o2, 440)}`, maskImage: `${hole(o1, 380)}, ${hole(o2, 440)}` } as any} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- app card (white, soft shadow, hairline)
export const AppCard: React.FC<{ x: number; y: number; w: number; h: number; r?: number; children?: React.ReactNode }> = ({ x, y, w, h, r = 34, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, background: P.white, overflow: 'hidden',
    boxShadow: '0 18px 60px rgba(40,36,120,.12)', outline: '1.5px solid rgba(20,18,58,.07)', outlineOffset: -1.5 }}>{children}</div>
);

// folder glyph used in card headers
export const FolderGlyph: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 60 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 16, background: P.lilac }}>
    <div style={{ position: 'absolute', left: s * .2, top: s * .3, width: s * .6 * .45, height: s * .44 * .3, borderRadius: 3, background: P.violet }} />
    <div style={{ position: 'absolute', left: s * .2, top: s * .3 + s * .44 * .15, width: s * .6, height: s * .44 * .85, borderRadius: 5, background: P.violet }} />
  </div>
);

// Word-type doc tile (generic, no third-party logo)
export const DocIcon: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 50, on }) => (
  <svg style={{ position: 'absolute', left: x, top: y - s / 2 }} width={s} height={s}>
    <rect width={s} height={s} rx={14} fill={on ? P.violet : P.doc} />
    {[-.16, 0, .16].map(k => <line key={k} x1={s * .3} y1={s / 2 + k * s} x2={k > 0 ? s * (.3 + .4 * .6) : s * .7} y2={s / 2 + k * s}
      stroke="rgba(255,255,255,.9)" strokeWidth={3} strokeLinecap="round" />)}
  </svg>
);

// one file row in a list. `f` = focus 0..1 (lilac band + violet bar), `tag` = chip on the right (shown with focus)
export const FileRow: React.FC<{ x: number; y: number; w: number; name: string; f: number; tag?: string; h?: number; divider?: boolean }> = ({ x, y, w, name, f, tag, h = 74, divider }) => {
  const on = f > .5, tg = clamp(f * 1.6 - .4);
  return (
    <>
      {f > 0 && <div style={{ position: 'absolute', left: x, top: y - h / 2, width: w, height: h, borderRadius: 18, background: P.lilac, opacity: f }}>
        <div style={{ position: 'absolute', left: 0, top: h / 2 - 22, width: 6, height: 44, borderRadius: 3, background: P.violet }} /></div>}
      <DocIcon x={x + 22} y={y} on={on} />
      <Text x={x + 94} y={y + 1} px={30} wt={on ? 650 : 500} ls={-.01}>{name}</Text>
      {tag && tg > 0 && <Pill x={x + w - 20} y={y} label={tag} scale={lerp(.6, 1, tg)} opacity={tg} anchor="right" />}
      {divider && <div style={{ position: 'absolute', left: x + 94, top: y + 46, width: w - 94, height: 2, background: P.line }} />}
    </>
  );
};

// ---------------------------------------------------------------- pill: violet chip (default) or white label pill with a coloured dot (hero style)
export const Pill: React.FC<{ x: number; y: number; label: string; dot?: string; scale?: number; opacity?: number; anchor?: 'left' | 'center' | 'right'; px?: number }> =
  ({ x, y, label, dot, scale = 1, opacity = 1, anchor = 'center', px = 26 }) => {
    const tx = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0';
    const white = !!dot;
    return (
      <div style={{ position: 'absolute', left: x, top: y, transform: `translate(${tx}, -50%) scale(${scale})`, transformOrigin: 'center', opacity,
        height: px * 1.7, padding: `0 ${px * .65}px`, borderRadius: px, display: 'flex', alignItems: 'center', gap: px * .4, whiteSpace: 'nowrap',
        background: white ? P.white : P.violet, color: white ? P.ink : P.white, fontFamily: SANS, fontSize: px, fontWeight: 650, letterSpacing: `${-.01 * px}px`,
        boxShadow: white ? '0 8px 24px rgba(40,36,120,.14)' : '0 5px 16px rgba(89,81,255,.4)' }}>
        {dot && <span style={{ width: px * .36, height: px * .36, borderRadius: '50%', background: dot }} />}{label}
      </div>
    );
  };

// ---------------------------------------------------------------- app tile: big gradient rounded square + white glyph (hero film)
const GLYPH: Record<string, string> = {
  files: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  chat: 'M4 5h16v11H9l-5 4z',
  tasks: 'M9 7h11M9 12h11M9 17h11M4 7l1 1 2-2M4 12l1 1 2-2M4 17l1 1 2-2',
  meetings: 'M3 7h12v10H3zM15 10l6-3v10l-6-3',
  docs: 'M6 3h8l4 4v14H6zM9 12h6M9 16h6',
};
export const AppTile: React.FC<{ x: number; y: number; s: number; kind: keyof typeof P.tiles }> = ({ x, y, s, kind }) => {
  const [a, b] = P.tiles[kind];
  return (
    <div style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s * .24,
      background: `linear-gradient(${a}, ${b})`, boxShadow: `0 ${s * .1}px ${s * .25}px ${b}55`, display: 'grid', placeItems: 'center' }}>
      <svg width={s * .5} height={s * .5} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={GLYPH[kind]} /></svg>
    </div>
  );
};

// ---------------------------------------------------------------- logo: app icon + cropped wordmark (the svg's own small mark is cut off)
export const AppIcon: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <div style={{ position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s * .24,
    background: `linear-gradient(#584FDC, ${P.deep})`, boxShadow: `0 ${s * .1}px ${s * .25}px rgba(47,43,153,.35)`, display: 'grid', placeItems: 'center' }}>
    <Img src={staticFile('mark-white.svg')} style={{ width: s * .6, marginTop: s * .03 }} />
  </div>
);
export const Logo: React.FC<{ cx: number; y: number; T?: number }> = ({ cx, y, T = 72 }) => {
  const wh = T * .52, ww = wh * 153 / 40, lw = T * 1.18 + ww, lx = cx - lw / 2;
  return (
    <>
      <AppIcon x={lx + T / 2} y={y} s={T} />
      <div style={{ position: 'absolute', left: lx + T * 1.18, top: y - wh * .55, width: ww, height: wh, overflow: 'hidden' }}>
        <Img src={staticFile('wordmark.svg')} style={{ position: 'absolute', left: -ww * 49 / 153, top: 0, height: wh, width: ww * 202 / 153 }} />
      </div>
    </>
  );
};

// ---------------------------------------------------------------- sticky CTA (Iris round 2) + price line
export const StickyCTA: React.FC<{ label: string; y?: number; w?: number; h?: number; px?: number }> = ({ label, y = CTA_Y, w = 800, h = 120, px = 38 }) => (
  <div style={{ position: 'absolute', left: W / 2 - w / 2, top: y - h / 2, width: w, height: h, borderRadius: h / 2, background: P.violet,
    boxShadow: '0 14px 40px rgba(89,81,255,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
    fontFamily: SANS, fontSize: px, fontWeight: 650, color: P.white, letterSpacing: `${-.02 * px}px`, whiteSpace: 'nowrap' }}>
    {label}
    <svg width={30} height={26} viewBox="0 0 30 26" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round"><path d="M2 13h26M16 1l12 12-12 12" /></svg>
  </div>
);
export const PriceLine: React.FC<{ text: string; y: number }> = ({ text, y }) => (
  <Text x={W / 2} y={y} px={30} wt={600} col={P.ink2} ls={-.01} align="center">{text}</Text>
);
