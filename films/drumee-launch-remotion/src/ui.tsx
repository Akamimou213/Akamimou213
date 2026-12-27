// Pieces of the film: springs, type, phone, mascot, faces. Everything is a pure function of time (seconds)
import React from "react";
import { Img, staticFile } from "remotion";

export const INK = "#0F1011", VIOLET = "#5950FF", INDIGO = "#433CC5", LAV = "#BEBBFF", CORAL = "#F0703F";
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const E = {
  out: (x: number) => 1 - (1 - x) ** 4, in: (x: number) => x ** 4, in3: (x: number) => x ** 3, expo: (x: number) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
  io: (x: number) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2), sine: (x: number) => 0.5 - Math.cos(Math.PI * x) / 2, lin: (x: number) => x,
};
/** value from a to b between times t0 and t1 */
export const k = (t: number, t0: number, t1: number, a = 0, b = 1, e: (x: number) => number = E.out) => a + (b - a) * e(cl((t - t0) / (t1 - t0)));
/** closed-form spring, 0 to 1, starting at t0 */
export const sp = (t: number, t0: number, K = 170, D = 17) => {
  const x = t - t0; if (x <= 0) return 0; const w = Math.sqrt(K), z = D / (2 * w); if (z >= 1) return 1 - Math.exp(-w * x) * (1 + w * x);
  const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x));
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const rnd = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const on = (t: number, a: number, b: number) => t >= a && t < b;

export type P = { x?: number; y?: number; z?: number; s?: number; sx?: number; sy?: number; r?: number; rx?: number; ry?: number; o?: number; b?: number };
type Cam = { p: number; X: number; Y: number; Z: number; S: number };
const CamCtx = React.createContext<Cam>({ p: 1700, X: 0, Y: 0, Z: 0, S: 1 });
/** Place something by its centre, measured from the centre of the frame. Depth is worked out here and drawn flat: hundreds of nested 3D layers
 *  make the browser drop pieces on random frames. Only things that turn in space (rx, ry, d3) open a small 3D stage of their own, with the same eye.
 *  cam: moves and scales everything inside it, like a camera */
export const At: React.FC<P & { children?: React.ReactNode; cam?: boolean; d3?: boolean; zi?: number }> = ({ x = 0, y = 0, z = 0, s = 1, sx = 1, sy = 1, r = 0, rx = 0, ry = 0, o = 1, b = 0, cam, d3, zi, children }) => {
  const c = React.useContext(CamCtx); if (o <= 0.002 || s <= 0.002) return null;
  const X = c.X + x * c.S, Y = c.Y + y * c.S, Z = c.Z + z * c.S, S = c.S * s, f = c.p / Math.max(80, c.p - Z);
  const fx: React.CSSProperties = { opacity: o < 1 ? o : undefined, filter: b > 0.3 ? `blur(${b}px)` : undefined };
  if (cam) { const inner = <CamCtx.Provider value={{ p: c.p, X, Y, Z, S }}>{children}</CamCtx.Provider>; return o < 1 || b > 0.3 ? <div style={{ position: "absolute", inset: 0, ...fx }}>{inner}</div> : inner; }
  const turn = rx || ry || d3;
  return (
    <div style={{ position: "absolute", left: 960, top: 540, width: 0, height: 0, zIndex: zi ?? 1000 + Math.round(Z), transform: `translate(${X * f}px,${Y * f}px) scale(${S * f})${turn ? "" : ` rotate(${r}deg) scale(${sx},${sy})`}`, ...fx }}>
      <div style={{ position: "absolute", width: "max-content", transform: "translate(-50%,-50%)", ...(turn ? { perspective: (c.p - Z) / S, perspectiveOrigin: `calc(50% - ${X / S}px) calc(50% - ${Y / S}px)` } : {}) }}>
        {turn ? <div style={{ transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${r}deg) scale(${sx},${sy})` }}>{children}</div> : children}</div></div>);
};
export const Space: React.FC<{ p?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ p = 1700, children, style }) =>
  <div style={{ position: "absolute", inset: 0, isolation: "isolate", ...style }}><CamCtx.Provider value={{ p, X: 0, Y: 0, Z: 0, S: 1 }}>{children}</CamCtx.Provider></div>;

/** a line of type. Each word arrives at its own time and leaves together */
export type W = [string, number, string?];
export const Say: React.FC<{ w: W[]; out: number; x?: number; y?: number; size?: number; color?: string; weight?: number; t: number; align?: "center" | "left"; dir?: number; i?: number; ls?: number }> = ({ w, out, x = 0, y = 0, size = 120, color = INK, weight = 650, t, align = "center", dir = 1, i = 20, ls = -0.05 }) => {
  if (t < w[0][1] - 0.05 || t > out + 0.4) return null;
  return (
    <div style={{ position: "absolute", left: align === "center" ? 0 : 960 + x, width: align === "center" ? 1920 : undefined, top: 540 + y, transform: `translate(${align === "center" ? x : 0}px,-50%)`, textAlign: align, fontSize: size, fontWeight: weight, letterSpacing: `${ls}em`, lineHeight: 1.02, color, whiteSpace: "pre", zIndex: i, perspective: 900 }}>
      {w.map(([s, a, c], n) => {
        if (s === "\n") return <br key={n} />;
        const p = k(t, a - 0.08, a + 0.36, 0, 1, E.expo), q = k(t, out + n * 0.018, out + n * 0.018 + 0.26, 0, 1, E.in3), vis = t >= a - 0.08 && q < 1;
        return <span key={n} style={{ display: "inline-block", color: c, opacity: vis ? Math.min(1, p * 3) * (1 - q) : 0, transform: `translateY(${(1 - p) * 0.62 * size * dir - q * size * 0.5 * dir}px) rotateX(${(1 - p) * -55 * dir}deg)`, transformOrigin: "50% 100%", filter: p < 0.9 || q > 0.02 ? `blur(${(1 - p) * 7 + q * 9}px)` : undefined }}>{s}{n < w.length - 1 ? " " : ""}</span>;
      })}
    </div>
  );
};

const MARK = "M13.8633 0C18.4888 0 21.014 2.05739 24.458 5.33105C24.458 5.33105 25.7258 6.48589 27.8027 5.70996C32.5213 4.32415 39.9138 2.19138 44.8301 2.7998C50.935 3.55539 52.4044 6.61606 53.458 8.44434C54.388 10.1023 55.495 12.434 55.9043 16.499C58.9614 18.9485 60.9998 22.8579 61 26.9658C61 32.421 58.1729 36.9157 53.502 38.9053C52.4539 45.1003 46.6739 50 40.2598 50C37.2483 49.9999 34.4489 48.8621 32.2471 47.1182C30.0451 48.8621 27.3007 50 24.2891 50C18.8357 50 14.5128 46.471 12.5928 41.6426C5.74724 41.1491 0 35.4875 0 28.4268C0 24.5799 1.07267 21.8533 3.63965 19.4141C3.26953 16.6819 3.20157 10.9754 3.76758 8.83301C4.48649 3.83702 8.73243 0 13.8633 0Z";

/** the Drumee mascot. sq: squash (+) or stretch (-), look: where the eyes go, lid: 0 open to 1 shut */
export const Mas: React.FC<{ w?: number; sq?: number; look?: [number, number]; lid?: number; happy?: boolean; ring?: boolean; id?: string }> = ({ w = 200, sq = 0, look = [0, 0], lid = 0, happy, ring = true, id = "m" }) => (
  <svg width={w} height={(w * 62) / 73} viewBox="-6 -6 73 62" style={{ display: "block", overflow: "visible", transform: `scale(${1 + sq * 0.5},${1 - sq * 0.5})`, transformOrigin: "50% 90%", filter: "drop-shadow(0 18px 20px rgba(50,40,160,.32))" }}>
    <defs>
      <linearGradient id={id + "g"} x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#8A83FF" /><stop offset=".45" stopColor="#5950FF" /><stop offset="1" stopColor="#3B34B8" /></linearGradient>
      <radialGradient id={id + "h"} cx=".3" cy=".16" r=".5"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    </defs>
    {ring ? <path d={MARK} fill="#fff" stroke="#fff" strokeWidth="8.5" strokeLinejoin="round" /> : null}
    <path d={MARK} fill={`url(#${id}g)`} /><path d={MARK} fill={`url(#${id}h)`} />
    {[32.18, 43.56].map((c, n) => happy ? <path key={n} d={`M${c - 4.4 + look[0]} ${24 + look[1]} q4.4 -8.4 8.8 0`} fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      : <rect key={n} x={c - 4.1 + look[0]} width="8.2" y={13.8 + look[1] + lid * 6.2} height={15.4 - lid * 12.2} rx={Math.min(4.1, (15.4 - lid * 12.2) / 2)} fill="#fff" />)}
  </svg>
);
export const FACES = ["bob", "mina", "petit", "alice", "minh", "lucas", "kim", "brenda", "julie"];
export const Face: React.FC<{ n: number; d?: number; gray?: number }> = ({ n, d = 150, gray = 0 }) => (
  <div style={{ width: d, height: d, borderRadius: "50%", border: `${d * 0.045}px solid #fff`, boxShadow: "0 22px 40px -12px rgba(50,40,160,.45), 0 0 0 1px rgba(89,80,255,.10)", overflow: "hidden", background: "#ddd", filter: gray ? `grayscale(${gray})` : undefined }}>
    <Img src={staticFile(`faces/${FACES[n % 9]}.jpg`)} style={{ width: "104%", height: "104%", marginLeft: "-2%", marginTop: "-2%", display: "block" }} /></div>
);
export const IC: Record<string, [string, string, string]> = {
  files: ["#7C75FF", "#4139C9", "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"], chat: ["#B06BF7", "#7A2FC8", "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  mail: ["#5A99FF", "#2563EB", "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"], tasks: ["#3DC67A", "#17803F", "m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"],
  meet: ["#FF9455", "#C2470F", "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"], cal: ["#A09AFF", "#5950FF", "M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18"],
};
export const Tile: React.FC<{ n: string; d?: number }> = ({ n, d = 120 }) => (
  <div style={{ width: d, height: d, borderRadius: d * 0.27, background: `linear-gradient(180deg,${IC[n][0]},${IC[n][1]})`, display: "grid", placeItems: "center", boxShadow: `0 ${d * 0.2}px ${d * 0.36}px -${d * 0.09}px rgba(50,40,160,.5), inset 0 ${d * 0.018}px ${d * 0.012}px rgba(255,255,255,.55)` }}>
    <svg viewBox="0 0 24 24" width={d * 0.54} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={IC[n][2]} /></svg></div>
);
/** a piece cut out of a real app screen */
export const Piece: React.FC<{ src: string; w: number; r?: number; glow?: string }> = ({ src, w, r = 24, glow = "rgba(50,40,160,.5)" }) => (
  <Img src={staticFile(`app/${src}.png`)} style={{ width: w, display: "block", borderRadius: r, boxShadow: `0 44px 70px -20px ${glow}, 0 0 0 1px rgba(89,80,255,.12)`, background: "#fff" }} />
);
/** a rounded slab with real thickness, seen in 3D. Lying down it is the table, standing up with a bezel it is the phone */
export const Slab: React.FC<{ w: number; h: number; r: number; d: number; bezel?: number; top?: string; shine?: number; back?: boolean; children?: React.ReactNode }> = ({ w, h, r, d, bezel = 0, top = "#fff", shine, back, children }) => {
  const N = 9, phone = bezel > 1;
  return (
    <div style={{ position: "relative", width: w + 2 * bezel, height: h + 2 * bezel, transformStyle: "preserve-3d" }}>
      <div style={{ position: "absolute", inset: -70, transform: `translateZ(${-d - 26}px)`, background: "radial-gradient(closest-side,rgba(60,50,180,.42) 40%,rgba(60,50,180,0))" }} />
      {Array.from({ length: N }, (_, n) => { const u = n / (N - 1), e = Math.max(0, Math.abs(u - 0.5) * 2 - 0.5), q = e * e * (phone ? 9 : 5); return (
        <div key={n} style={{ position: "absolute", inset: q, borderRadius: r + bezel - q, transform: `translateZ(${(u - 1) * d}px)`, background: phone ? `linear-gradient(100deg,#8d88b8 0%,#f6f5ff ${14 + u * 6}%,#a29dcc 30%,#d6d3f0 55%,#7d78a8 80%,#efeeff 100%)` : `linear-gradient(90deg,#7F78FF,#5950FF 50%,#433CC5)` }} />); })}
      {phone && back ? <div style={{ position: "absolute", inset: 0, transform: `translateZ(${-d - 3}px) rotateY(180deg)`, backfaceVisibility: "hidden", borderRadius: r + bezel, background: "linear-gradient(150deg,#8079FF,#4038BC)", display: "grid", placeItems: "center" }}><Mas w={w * 0.4} ring={false} id="bk" /></div> : null}
      {phone ? <div style={{ position: "absolute", inset: 1, borderRadius: r + bezel, background: "#08070f", transform: "translateZ(3px)", opacity: Math.min(1, bezel / 5) }} /> : null}
      <div style={{ position: "absolute", left: bezel, top: bezel, width: w, height: h, borderRadius: r, overflow: "hidden", transform: "translateZ(7px)", background: top }}>{children}
        {shine !== undefined ? <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg,rgba(255,255,255,0) ${shine - 16}%,rgba(255,255,255,.4) ${shine}%,rgba(255,255,255,0) ${shine + 9}%)` }} /> : null}</div>
    </div>
  );
};
export const Scr: React.FC<{ n: string; x?: number; y?: number; o?: number; s?: number }> = ({ n, x = 0, y = 0, o = 1, s = 1 }) => <Img src={staticFile(`app/s-${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", transform: `translate(${x}%,${y}%) scale(${s})`, opacity: o }} />;
