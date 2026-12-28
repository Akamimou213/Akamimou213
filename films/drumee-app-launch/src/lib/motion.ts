// Every move in the film is a pure function of time in seconds.
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const inv = (a: number, b: number, v: number) => clamp((v - a) / (b - a));
export const map = (v: number, a: number, b: number, c: number, d: number) => lerp(c, d, inv(a, b, v));

export const E = {
  inQuad: (u: number) => u * u,
  inOutQuad: (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2),
  inCubic: (u: number) => u ** 3,
  inQuart: (u: number) => u ** 4,
  outCubic: (u: number) => 1 - (1 - u) ** 3,
  outQuart: (u: number) => 1 - (1 - u) ** 4,
  outQuint: (u: number) => 1 - (1 - u) ** 5,
  outExpo: (u: number) => (u >= 1 ? 1 : 1 - 2 ** (-10 * u)),
  inOutCubic: (u: number) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2),
  inOutQuint: (u: number) => (u < 0.5 ? 16 * u ** 5 : 1 - (-2 * u + 2) ** 5 / 2),
  lin: (u: number) => u,
};
export type Ease = (u: number) => number;
export const tw = (t: number, a: number, b: number, e: Ease = E.outQuint) => e(inv(a, b, t));

// Damped spring 0 -> 1, solved exactly, so any frame can be drawn on its own.
export const spring = (t: number, t0: number, k = 220, c = 24) => {
  const x = t - t0;
  if (x <= 0) return 0;
  const w = Math.sqrt(k), z = c / (2 * w);
  if (z < 0.999) {
    const d = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x));
  }
  const r = w * z, q = w * Math.sqrt(Math.max(1e-6, z * z - 1)), a = -r + q, b = -r - q;
  return 1 - (b * Math.exp(a * x) - a * Math.exp(b * x)) / (b - a);
};
// A value that springs from key to key. Springs add up, so an interrupted move keeps its speed.
export const track = (t: number, keys: [number, number, number?, number?][], k = 90, c = 18) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) v += (keys[i][1] - keys[i - 1][1]) * spring(t, keys[i][0], keys[i][2] ?? k, keys[i][3] ?? c);
  return v;
};
export const steps = <T,>(t: number, keys: [number, T][]) => {
  let v = keys[0][1];
  for (const [a, b] of keys) if (t >= a) v = b;
  return v;
};
// The ring of a hit: strongest on contact, gone in half a second.
export const ring = (t: number, t0: number, amp = 1, f = 24, d = 9) => (t < t0 ? 0 : amp * Math.exp(-d * (t - t0)) * Math.cos(f * (t - t0)));
export const press = (t: number, t0: number, depth = 0.07) => 1 - depth * inv(t0 - 0.08, t0, t) * (1 - spring(t, t0 + 0.03, 420, 18));
export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), v = clamp(u); return `rgb(${p.map((x, i) => Math.round(x + (q[i] - x) * v)).join(',')})`; };
