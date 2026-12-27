// Drumee mobile launch, 60 s. One idea: the table your first three people sat at stretches as the team grows, then comes back as the phone.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { At, CORAL, E, Face, IC, INDIGO, INK, k, LAV, Mas, mix, on, Piece, rnd, Say, Scr, Slab, sp, Space, Tile, VIOLET } from "./ui";

const TILT = 56, C = Math.cos((TILT * Math.PI) / 180), S = Math.sin((TILT * Math.PI) / 180);
const beat = (t: number, a: number, len = 0.42) => (t < a ? 0 : Math.exp(-(t - a) / (len * 0.45)) * Math.cos((t - a) * 17));    // a hit that rings out
const INIT: [string, string][] = [["AR", "#B7500A"], ["BL", "#5950FF"], ["MT", "#17803F"], ["SK", "#7A2FC8"], ["JD", "#2563EB"], ["EM", "#0F766E"], ["NO", "#C2470F"]];
const Person: React.FC<{ n: number; d?: number; gray?: number }> = ({ n, d = 150, gray }) => n < 9 ? <Face n={n} d={d} gray={gray} /> : (
  <div style={{ width: d, height: d, borderRadius: "50%", border: `${d * 0.045}px solid #fff`, background: INIT[(n - 9) % 7][1], color: "#fff", display: "grid", placeItems: "center", fontSize: d * 0.34, fontWeight: 600, letterSpacing: "-.02em", boxShadow: "0 22px 40px -12px rgba(50,40,160,.45)" }}>{INIT[(n - 9) % 7][0]}</div>);

const Paper: React.FC<{ t: number; tone?: "light" | "indigo" | "dark"; hue?: string; heat?: number }> = ({ t, tone = "light", hue = "#cfcbff", heat = 0 }) => {
  const d = (a: number, b: number, c: number) => a + Math.sin(t * b + c) * 90;
  const bg = tone === "light" ? "#fdfcff" : tone === "indigo" ? "#5148F0" : "#0B0A21", b1 = tone === "light" ? hue : tone === "indigo" ? "#7F78FF" : "#3a33b8", b2 = tone === "light" ? "#dfdcff" : tone === "indigo" ? "#3D36C4" : "#1d1a55";
  return (<AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
    <div style={{ position: "absolute", width: 1700, height: 1300, left: d(820, 0.5, 0), top: d(-420, 0.37, 1), background: `radial-gradient(closest-side,${b1},transparent)`, opacity: 0.95 }} />
    <div style={{ position: "absolute", width: 1500, height: 1100, left: d(-620, 0.43, 2), top: d(430, 0.31, 3), background: `radial-gradient(closest-side,${b2},transparent)` }} />
    {heat ? <div style={{ position: "absolute", inset: -200, background: `radial-gradient(closest-side,rgba(255,170,130,0) 40%,rgba(255,140,95,${heat}))` }} /> : null}
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(${tone === "light" ? "rgba(89,80,255,.20)" : "rgba(255,255,255,.12)"} 1.5px,transparent 1.8px) 0 0/30px 30px`, WebkitMaskImage: "radial-gradient(closest-side,#000 10%,transparent)" }} />
  </AbsoluteFill>);
};

/** the table: a slab lying down. People sit around it at (angle, radius) */
const seat = (a: number, rx: number, ry: number) => { const px = Math.cos(a) * rx, py = Math.sin(a) * ry; return { x: px, y: py * C, z: py * S }; };
const Bubble: React.FC<{ c?: string }> = ({ c = VIOLET }) => (<div style={{ background: c, borderRadius: 40, borderBottomLeftRadius: 8, padding: "20px 24px", display: "flex", gap: 9, boxShadow: "0 20px 34px -10px rgba(50,40,160,.5)" }}>{[0, 1, 2].map((n) => <div key={n} style={{ width: 16, height: 16, borderRadius: 9, background: "#fff" }} />)}</div>);

// ---------- 0 to 10: three people, one table. Then it grows
const Table: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 0, 10.5)) return null;
  const G = k(t, 8.45, 10.2, 0, 1, E.io), jump = t > 6.3 ? k(t, 6.3, 6.6, 0, 1, E.out) - k(t, 7.1, 7.45, 0, 1, E.in3) : 0;
  const w = 640 + G * 5200, cam = mix(1, 0.44, G), go = k(t, 9.75, 10.35, 0, 1, E.in3), hit = beat(t, 3.02) * 0.05 + beat(t, 7.45) * 0.09 + beat(t, 0.02) * 0.03;
  const three = [[-2.85, 1], [-0.29, 0], [-1.5708, 2]] as const;
  return (<>
    <Space>
      <At cam x={-go * 2600} y={215 + G * 40 + k(t, 0, 1.5, 60, 0)} s={cam * (1 + k(t, 0, 8, 0, 0.05, E.lin)) * k(t, 0, 1.5, 1.3, 1)} b={go * 14}>
        <At rx={TILT} s={1 + hit}><Slab w={w} h={430} r={110} d={46} top="linear-gradient(160deg,#ffffff,#eceaff)" /></At>
        {three.map(([a, n], i) => {
          const p = seat(a, w / 2 + 40, 285), a0 = [-1, -1, 1.5][i], q = i < 2 ? 1 : sp(t, a0, 190, 15), air = jump * (i === 2 ? 250 : 235), cx = mix(p.x, [-215, 215, 0][i], jump), talk = t > 4 && t < 6.2 ? Math.max(0, Math.sin((t - 4) * 9 + i * 2.1)) * 0.05 : 0;
          return <At key={i} zi={2000 + i} x={cx} y={mix(p.y, i === 2 ? 0 : 60, jump) - 74 - air} z={mix(p.z, 60 + i * 4, jump)} s={q * (1 + talk) / mix(1, 0.8, G)} r={jump * [-10, 10, 0][i]}><Person n={n} d={196} /></At>;
        })}
        {t > 4 && t < 6.5 ? [0, 1, 2, 3, 4].map((n) => {                                  // one conversation: it never leaves the table
          const a0 = 4.02 + n * 0.42, u = k(t, a0, a0 + 0.5, 0, 1, E.sine); if (u <= 0 || u >= 1) return null; const f = seat(three[n % 3][0], 300, 220), g = seat(three[(n + 1) % 3][0], 300, 220);
          return <At key={n} x={mix(f.x, g.x, u)} y={mix(f.y, g.y, u) - 150 - Math.sin(Math.PI * u) * 130} z={120} s={0.5 + 0.55 * Math.sin(Math.PI * u)} r={(u - 0.5) * 24}><Bubble c={[VIOLET, "#A45CF0", INDIGO][n % 3]} /></At>;
        }) : null}
        {G > 0 ? Array.from({ length: 22 }, (_, n) => {                                    // the new ones, on both sides, further and further out
          const side = n % 2 ? 1 : -1, far = 1 + Math.floor(n / 4), back = n % 4 < 2, X = side * (330 + far * 480 + (n % 3) * 90), a0 = 8.55 + n * 0.062;
          return <At key={n} x={X} y={(back ? -270 : 285) * C - 80} z={(back ? -270 : 285) * S} s={sp(t, a0, 210, 14) * 1.3}><Person n={3 + (n % 13)} d={186} /></At>;
        }) : null}
      </At>
    </Space>
    <Say t={t} y={-350} size={128} out={2.62} w={[["Remember when it was", -0.5], ["\n", 0], ["just the", 1.1], ["three of you?", 1.62, VIOLET]]} />
    <Say t={t} y={-350} size={170} out={3.78} w={[["One", 3.0], ["table.", 3.2, VIOLET]]} />
    <Say t={t} y={-350} size={170} out={5.3} w={[["One", 4.0], ["conversation.", 4.24, VIOLET]]} />
    <Say t={t} y={-420} size={92} out={6.45} w={[["And", 5.6], ["you", 5.95], ["were", 6.3]]} />
    {on(t, 6.5, 8.3) ? <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 262, fontWeight: 800, letterSpacing: "-.065em", color: VIOLET, zIndex: 30, transform: `translateY(${k(t, 8.05, 8.3, 0, 500, E.in3)}px) scale(${1 + (1 - sp(t, 6.5, 260, 16)) * 0.9})`, opacity: k(t, 6.5, 6.6) }}>unstoppable.</div> : null}
    <Say t={t} y={-350} size={190} out={9.7} w={[["Then", 8.5], ["you", 8.72], ["grew!", 8.95, VIOLET]]} />
  </>);
};

// ---------- 10 to 14: one question, five apps
const APPS: [string, string, string][] = [["chat", "Team chat", "128 unread"], ["mail", "Inbox", "No results"], ["files", "Cloud drive", "3 folders called Client"], ["tasks", "Task board", "Last updated in May"], ["meet", "Group text", "Ask Kim?"]];
const Hunt: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 9.9, 14.1)) return null;
  const st = [10.0, 10.75, 11.5, 12.25, 13.0], pos = st.reduce((a, s0, n) => (n ? a + k(t, s0 - 0.16, s0 + 0.26, 0, 1, E.io) : a), 0), sp0 = 1500, inn = k(t, 9.9, 10.35, 1, 0), vel = st.slice(1).reduce((a, s0) => a + Math.sin(Math.PI * k(t, s0 - 0.16, s0 + 0.26, 0, 1, E.lin)), 0);
  const out = k(t, 13.75, 14.05, 0, 1, E.in3);
  return (<>
    <Space p={1500}>{APPS.map(([ic, name, ans], n) => {
      const d = n - pos, hit = beat(t, st[n] + 0.32) * 7;
      return Math.abs(d) > 1.9 ? null : <At key={n} x={d * sp0 + inn * 1700} y={110 + hit + out * 900} z={-Math.abs(d) * 320} ry={d * -34} r={(rnd(n) - 0.5) * 5} b={vel * 9}>
        <div style={{ width: 980, height: 610, borderRadius: 38, background: "#fff", boxShadow: "0 70px 110px -40px rgba(50,40,160,.45), 0 0 0 1px rgba(89,80,255,.12)", padding: 40, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 44, fontWeight: 650, letterSpacing: "-.03em" }}><Tile n={ic} d={82} />{name}</div>
          {[0, 1, 2].map((m) => <div key={m} style={{ display: "flex", gap: 22, marginTop: m ? 26 : 200, opacity: 0.8 - m * 0.2 }}><div style={{ width: 46, height: 46, borderRadius: 23, background: "#e9e7fb" }} /><div style={{ width: 340 + rnd(n, m) * 420, height: 24, marginTop: 11, borderRadius: 12, background: "#eeecfb" }} /></div>)}
          <div style={{ position: "absolute", right: 46, bottom: 56, transform: `scale(${sp(t, st[n] + 0.32, 300, 16)}) rotate(-3deg)`, transformOrigin: "100% 50%", background: "#FFE9DD", color: "#B0480F", fontSize: 40, fontWeight: 600, letterSpacing: "-.02em", borderRadius: 20, padding: "18px 30px" }}>{ans}</div>
        </div></At>; })}</Space>
    <Space><At x={-40 + vel * 60} y={(t < 13.8 ? 20 : 20 - out * 500) + beat(t, st[Math.min(4, Math.round(pos))] + 0.32) * 16} s={sp(t, 10.1, 200, 15)} r={-2 + vel * -5} sx={1 + vel * 0.1}>
      <div style={{ background: VIOLET, color: "#fff", fontSize: 54, fontWeight: 600, letterSpacing: "-.03em", borderRadius: 44, borderBottomLeftRadius: 10, padding: "26px 42px", whiteSpace: "nowrap", boxShadow: "0 34px 54px -14px rgba(50,40,160,.6)" }}>Did the client say yes?</div></At></Space>
    <Say t={t} y={-400} size={148} out={12.5} w={[["Five", 11.66], ["apps.", 11.98, CORAL]]} /><Say t={t} y={-400} size={148} out={13.7} w={[["One", 12.78], ["question.", 13.02, VIOLET]]} />
  </>);
};

// ---------- 14 to 16.7: every hire, another bill
const BT = [14.0, 14.5, 15.0, 15.25, 15.5, 15.75, 15.88, 16.0, 16.12, 16.25, 16.37, 16.5];
const Bills: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 13.9, 17.0)) return null;
  const H = 62, n0 = BT.filter((b) => t >= b).length, lift = BT.reduce((a, b) => a + sp(t, b, 200, 22) * H, 0), out = k(t, 16.62, 16.95, 0, 1, E.in3), sway = Math.sin(t * 9) * Math.min(6, n0 * 0.5);
  return (<><Space p={2100}><At d3 x={500} y={340 + lift * 0.42 + out * 700} s={1 - out * 0.2}>
      {BT.map((b, n) => { if (t < b - 0.22) return null; const q = k(t, b - 0.22, b, 0, 1, E.in3), z = n * H + (1 - q) * 900, r = -32 + (rnd(n) - 0.5) * 16 + sway * (n / 12), q1 = (r * Math.PI) / 180;
        return <div key={n} style={{ position: "absolute", left: -210, top: -270, width: 420, height: 540, borderRadius: 26, background: "#fff", padding: 36, transform: `rotateX(58deg) translateZ(${z}px) rotateZ(${r}deg)`, boxShadow: Array.from({ length: 9 }, (_, l) => `${Math.sin(q1) * (l + 1) * 10}px ${Math.cos(q1) * (l + 1) * 10}px 0 ${l === 8 ? "#E2703F" : "#F58A5E"}`).join(",") }}>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-.03em", color: INK }}>Invoice</div><div style={{ marginTop: 26, width: 230, height: 18, borderRadius: 9, background: "#eceaf8" }} /><div style={{ marginTop: 16, width: 300, height: 18, borderRadius: 9, background: "#eceaf8" }} /><div style={{ position: "absolute", left: 36, bottom: 36, fontSize: 62, fontWeight: 700, letterSpacing: "-.05em", color: "#D4521C" }}>+1 seat</div></div>; })}
    </At></Space>
    <Space>{BT.map((b, n) => { const a = b - 0.1, u = t - a; if (u < 0 || u > 1.2) return null; const dir = n % 2 ? 1 : -1; return <At key={n} x={500 + (dir > 0 ? 120 + u * 330 : -60 - u * 120)} y={-60 - Math.sin(Math.min(1, u / 0.9) * Math.PI) * 280 + u * u * 520} s={sp(t, a, 230, 15) * 0.95} r={dir * u * 40} o={1 - k(t, a + 0.9, a + 1.2)}><Person n={(n * 5 + 3) % 16} d={170} /></At>; })}</Space>
    <Say t={t} x={-850} y={-20} align="left" size={150} out={16.55} w={[["Every", 14.1], ["new hire.", 14.45], ["\n", 0], ["Another", 15.35], ["bill.", 15.8, "#E0561F"]]} /></>);
};

// ---------- 16.7 to 20.8: who has your files now
const Hands: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 16.65, 21.2)) return null;
  const z = 2.7 * Math.pow(0.2, k(t, 16.75, 18.6, 0, 1, E.sine)), out = k(t, 20.55, 21.1, 0, 1, E.in3), dx = 320, dy = 270; const cells: React.ReactNode[] = [];
  for (let j = -4; j <= 4; j++) for (let i = -8; i <= 8; i++) {
    const r = Math.hypot(i * 1.05, j * 1.2), a0 = 16.7 + r * 0.15; if (t < a0) continue; const X = (i + (j & 1 ? 0.5 : 0)) * dx, Y = j * dy; if (Math.abs(X * z) > 1150 || Math.abs(Y * z) > 700) continue;
    const f = k(t, 18.55 + r * 0.075, 18.85 + r * 0.075, 0, 1, E.io), n = Math.abs(i * 5 + j * 3 + 40) % 16, near = Math.abs(Y * z) < 150 && Math.abs(X * z) < 760 ? k(t, 17.2, 17.8, 1, 0) : 1;
    cells.push(<At key={`${i},${j}`} x={X * z * (1 + out * 1.6)} y={Y * z * (1 + out * 1.6)} s={sp(t, a0, 200, 16) * z} o={near * (1 - out)}>
      <div style={{ position: "relative", width: 220, height: 220, transform: `rotateY(${f * 180}deg)`, transformStyle: "preserve-3d" }}>
        {f < 0.5 ? <><Person n={n} d={200} /><div style={{ position: "absolute", right: -34, bottom: -18, transform: `rotate(${(rnd(i, j) - 0.5) * 20}deg)` }}><Piece src="p-fold" w={112} r={16} /></div></>
          : <div style={{ width: 200, height: 200, borderRadius: 100, background: "#E3E1EE", color: "#8d8aa5", display: "grid", placeItems: "center", fontSize: 110, fontWeight: 700, transform: "scaleX(-1)" }}>?</div>}
      </div></At>);
  }
  return (<><Space>{cells}</Space>
    <Say t={t} y={0} size={150} out={18.35} w={[["Who", 16.98], ["has", 17.15], ["your files", 17.35, VIOLET], ["now?", 17.78]]} /><Say t={t} size={150} out={19.15} w={[["Honestly…", 18.5]]} /><Say t={t} size={150} out={20.5} w={[["You’re", 19.3], ["not", 19.5], ["sure.", 19.7, "#E0561F"]]} /></>);
};

// ---------- 20.8 to 29: far apart, then everyone comes back and the table becomes the phone
const RING = Array.from({ length: 16 }, (_, n) => -Math.PI / 2 + (n / 16) * Math.PI * 2 + 0.19);
const Back: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 20.7, 29.0)) return null;
  const inn = k(t, 20.8, 21.7), J = sp(t, 24.5, 95, 15), far1 = k(t, 21, 24.4, 0, 1, E.lin), up = k(t, 26.15, 26.85, 0, 1, E.io), W = mix(mix(3300 + far1 * 1500, 640, J), 330, up), Hh = mix(430, 716, up), cam = mix(0.36, 1, J), X = up * 500;
  const drop = k(t, 27.5, 28.0, 0, 1, E.in3), hop = k(t, 26.95, 27.4), py = mix(-10, -130, hop) + drop * 285 + beat(t, 28.0) * 26, pk = k(t, 26.75, 27.35), th = beat(t, 28.0) * 0.06, wait = k(t, 28.62, 28.98, 0, 1, E.sine);
  return (<>
    <Space style={{ zIndex: 1 }}>{t > 26.7 ? <At x={500} y={mix(1150, 330, pk)} sy={1 - th - wait * 0.05} sx={1 + th * 0.6}><PocketBack /></At> : null}</Space>
    <Space style={{ zIndex: 2 }}><At cam x={X} y={up > 0 ? mix(170, py, up) + wait * 34 : 190 + (1 - inn) * 70} s={cam * (1 - drop * 0.02)} o={k(t, 20.8, 21.3)}>
      <At d3 rx={TILT * (1 - up)} ry={hop * 8 * (1 - drop)} r={hop * -7 * (1 - drop)}><Slab w={W} h={Hh} r={mix(110, 52, up)} d={mix(46, 34, up)} bezel={up * 8} top="linear-gradient(160deg,#ffffff,#eceaff)">{up > 0.3 ? <div style={{ position: "absolute", inset: 0, opacity: k(up, 0.45, 0.9, 0, 1, E.lin) }}><Scr n="home" /></div> : null}</Slab></At>
      {RING.map((a, n) => {
        const far = n === 0 || n === 8, lone = n === 0 ? 1 : 0, a1 = far ? 24.5 : (n % 2 ? 24.62 : 25.55) + (n % 5) * 0.07, q = far ? 1 : sp(t, a1, 120, 15), suck = k(t, 26.2 + n * 0.028, 26.66 + n * 0.028, 0, 1, E.in3), p = seat(a, 440, 330), ang = a + suck * 2.2;
        const from = far ? { x: (lone ? 1 : -1) * (1600 + far1 * 750), y: 0, z: 0 } : { x: Math.cos(a) * 7000, y: Math.sin(a) * 4200, z: 0 }, Q = far ? J : q, pp = seat(ang, 440, 330);
        return <At key={n} zi={2000 + Math.round(p.y)} x={mix(from.x, mix(p.x, pp.x, suck > 0 ? 1 : 0) * (1 - suck), Q)} y={mix(from.y, (suck > 0 ? pp.y : p.y) * (1 - suck), Q) - 74 * (1 - suck) * (far ? 1 : Q)} z={mix(0, p.z * (1 - suck), Q) + suck * 40} s={(1 - suck * 0.86) / (far ? mix(0.42, 1, J) : 1)} o={suck > 0.97 ? 0 : 1} r={suck * 160}><Person n={[1, 5, 9, 3, 12, 6, 10, 4, 0, 7, 11, 2, 13, 8, 14, 15][n]} d={152} gray={far ? (1 - J) * 0.55 : 0} /></At>; })}
    </At></Space>
    <Space style={{ zIndex: 3 }}>{t > 28.05 ? <At x={745} y={mix(330, -42, sp(t, 28.12, 170, 13)) + wait * 60} r={10}><Mas w={190} look={[t < 28.55 ? -2 : 1, -1]} lid={on(t, 28.45, 28.55) ? 1 : 0} id="pk" /></At> : null}
      {t > 26.7 ? <At x={500} y={mix(1150, 330, pk)} sy={1 - th - wait * 0.05} sx={1 + th * 0.6}><PocketFront /></At> : null}</Space>
    <Say t={t} y={-330} size={124} out={24.25} w={[["You didn’t build a team", 21.05], ["\n", 0], ["to feel", 22.3], ["this", 22.6], ["far apart.", 22.85, VIOLET]]} />
    <Say t={t} y={-390} size={150} out={25.75} w={[["So", 24.5], ["bring", 24.7], ["them", 24.95], ["back.", 25.2, VIOLET]]} /><Say t={t} y={-390} size={170} out={26.45} w={[["All", 25.9, VIOLET], ["of", 26.08], ["them.", 26.2]]} />
    <Say t={t} x={-840} y={-40} align="left" size={158} out={28.75} w={[["Right into", 26.95], ["\n", 0], ["your", 27.4], ["pocket.", 27.62, VIOLET]]} />
  </>);
};
const PW = 760, PHt = 760, shape = "M0 60 Q380 104 760 60 L760 560 Q760 640 690 672 L420 752 Q380 764 340 752 L70 672 Q0 640 0 560 Z";
const PocketBack: React.FC = () => <svg width={PW} height={PHt} style={{ display: "block", overflow: "visible" }}><path d="M0 60 Q380 4 760 60 L760 400 L0 400 Z" fill="#231E7C" /></svg>;
const PocketFront: React.FC = () => (<svg width={PW} height={PHt} style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 50px 50px rgba(40,30,140,.4))" }}>
  <defs><linearGradient id="pf" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stopColor="#5F57FF" /><stop offset="1" stopColor="#3A33B4" /></linearGradient><pattern id="tw" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="9" height="9" fill="none" /><rect width="3" height="9" fill="#fff" opacity=".07" /></pattern></defs>
  <path d={shape} fill="url(#pf)" /><path d={shape} fill="url(#tw)" /><path d="M0 60 Q380 104 760 60 L760 134 Q380 178 0 134 Z" fill="#fff" opacity=".1" />
  <path d="M22 146 Q380 190 738 146 M22 160 Q380 204 738 160" fill="none" stroke={LAV} strokeWidth="5" strokeDasharray="17 12" strokeLinecap="round" /><path d="M24 90 L24 556 Q24 620 82 648 L346 728 Q380 738 414 728 L678 648 Q736 620 736 556 L736 90" fill="none" stroke={LAV} strokeWidth="5" strokeDasharray="17 12" strokeLinecap="round" />
  <g transform="translate(290,330)"><rect width="180" height="118" rx="16" fill="#fff" /><image href={staticFile("brand/wordmark.svg")} x="18" y="38" width="144" height="42" /></g></svg>);

// ---------- 29 to 40: meet Drumee, and what the team does with it
const VERB: [string, string, string][] = [["Ask.", "chat", "chat"], ["Share.", "files", "files"], ["Answer.", "mail", "home"], ["Assign.", "tasks", "tasks"], ["Plan.", "cal", "cal"], ["Meet.", "meet", "meet"]], V0 = 31.0, VS = 0.75;
const Meet: React.FC<{ t: number }> = ({ t }) => {
  if (!on(t, 29.0, 40.0)) return null;
  const J = sp(t, 29.0, 90, 13), pos = VERB.reduce((a, _, n) => (n ? a + sp(t, V0 + n * VS - 0.06, 260, 25) : a), 0), go = k(t, 30.55, 31.05, 0, 1, E.io), ring = k(t, 35.55, 36.2, 0, 1, E.io), shut = k(t, 38.35, 38.85, 0, 1, E.io), w = 330;
  const kick = VERB.reduce((a, _, n) => a + beat(t, V0 + n * VS) * (n % 2 ? 1 : -1), 0), x0 = mix(mix(500, 0, k(t, 29.0, 29.7)), 545, go) * (1 - ring), y0 = mix(mix(189, 330, J), 20, go) + ring * 175, s0 = mix(mix(1, 1.22, J), 1.27, go), hue = IC[VERB[Math.round(pos)][1]][0];
  const spin = t > 35.5 ? (t - 35.5) * 95 + k(t, 35.5, 38.8, 0, 200, E.sine) : 0, joy = k(t, 38.55, 38.9) * (1 - k(t, 39.62, 39.95, 0, 1, E.in3));
  return (<>
    {on(t, 30.8, 35.9) ? <div style={{ position: "absolute", left: 960 + 545 - 760, top: -200, width: 1520, height: 1480, background: `radial-gradient(closest-side,${hue}88,transparent)`, opacity: go * (1 - ring) }} /> : null}
    {on(t, 29.0, 31.2) ? <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center", alignItems: "flex-end", fontSize: 440, fontWeight: 700, letterSpacing: "-.065em", lineHeight: 1, color: VIOLET, transform: `translateX(${-go * 1900}px)`, filter: go > 0.05 ? `blur(${go * 16}px)` : undefined }}>
      {[..."drumee"].map((c, n) => { const q = sp(t, 29.12 + n * 0.055, 130, 13); return <span key={n} style={{ display: "inline-block", transform: `translateY(${(1 - q) * 520}px) rotate(${(1 - q) * (n % 2 ? 14 : -14)}deg)`, opacity: q > 0.01 ? 1 : 0 }}>{c}</span>; })}
      <div style={{ marginLeft: 36, marginBottom: 66, transform: `translateY(${-(1 - sp(t, 29.6, 150, 11)) * 700}px)` }}><Mas w={210} sq={beat(t, 29.92) * 0.3} look={[-3, 2]} happy={on(t, 30.2, 30.55)} id="mt" /></div></div> : null}
    {on(t, 30.75, 36.0) ? <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>{VERB.map(([v, ic], n) => { const d = n - pos, a = Math.max(0, 1 - Math.abs(d)); return Math.abs(d) > 2.2 ? null : (
      <div key={n} style={{ position: "absolute", left: 90, top: 540 + d * 275, transform: `translate(${(1 - go) * -900 - k(t, 35.42, 35.8, 0, 1400, E.in3)}px,-50%) scale(${0.8 + 0.2 * a})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 44, opacity: 0.16 + 0.84 * a }}><Tile n={ic} d={150} /><span style={{ fontSize: 214, fontWeight: 750, letterSpacing: "-.065em", color: a > 0.5 ? INK : "#8F88FF" }}>{v}</span></div>); })}</div> : null}
    <Space p={1800} style={{ zIndex: 2 }}>
      {ring > 0 ? VERB.map(([, , scr], n) => { if (n === 5) return null; const a = ((n + 1) * 60 + spin) * (Math.PI / 180), R = 660 * mix(0.45, 1, ring) * (1 - shut * 0.7); return <At key={n} x={Math.sin(a) * R * 1.12} y={y0 + Math.sin(a * 2) * 16} z={Math.cos(a) * R - 560 * ring} ry={Math.sin(a) * 38} s={s0 * 0.7 * sp(t, 35.62 + n * 0.05, 170, 17) * (1 - shut)}><Slab w={w} h={716} r={52} d={34} bezel={8}><Scr n={scr} /></Slab></At>; }) : null}
      <At x={ring > 0 ? Math.sin((spin * Math.PI) / 180) * 660 * 1.12 * ring * (1 - shut) : x0} y={ring > 0 ? y0 : y0} z={ring > 0 ? (Math.cos((spin * Math.PI) / 180) * 660 * (1 - shut) - 560) * ring : 0} ry={(1 - J) * -400 + go * (1 - ring) * (-15 + kick * 9) + Math.sin((spin * Math.PI) / 180) * 38 * ring * (1 - shut)} rx={go * (1 - ring) * 4} s={mix(s0, s0 * mix(0.7, 0.8, shut), ring)}>
        <Slab w={w} h={716} r={52} d={34} bezel={8} back={t < 29.8} shine={mix(-30, 140, k(t, 29.5, 30.4, 0, 1, E.sine))}>{t < 30.85 ? <Scr n="home" /> : VERB.map(([, , scr], n) => <Scr key={n} n={scr} x={(n - pos) * 100} />)}
          {on(t, 32.2, 33.4) ? <div style={{ position: "absolute", inset: 0, background: "rgba(253,252,255,.72)", transform: `translateX(${(2 - pos) * 100}%)` }} /> : null}</Slab></At>
      {VERB.map(([, ic], n) => { const a = V0 + n * VS, q = sp(t, a + 0.06, 220, 15), o = k(t, a + VS - 0.1, a + VS + 0.06, 1, 0, E.in3); if (t < a || o <= 0 || (n === 5 && t > 35.6)) return null; const L = { x: 545, z: 130 }, P = (src: string, W: number, dx: number, dy: number, r: number, i = 0) => <At key={src} x={L.x + dx * q} y={mix(0, dy, q) - (1 - o) * 120} z={L.z + i * 30} s={mix(0.3, 1, sp(t, a + 0.06 + i * 0.07, 220, 15))} r={r * q} o={o}><Piece src={src} w={W} r={26} /></At>;
        return <React.Fragment key={n}>{ic === "chat" ? P("p-bub", 540, -110, 70, -4) : ic === "files" ? P("p-fold", 330, 150, 120, 6) : ic === "mail" ? <>{P("p-r1", 560, -20, -190, -3)}{P("p-r2", 560, 40, -40, 2, 1)}{P("p-r3", 560, 0, 110, -2, 2)}</> : ic === "tasks" ? P("p-card", 520, -55, 40, -4) : ic === "cal" ? <At x={545 - 40 * q} y={-20 - (1 - o) * 120} z={150} s={q} r={-5} o={o}><div style={{ width: 470, borderRadius: 26, background: "#E6E4FF", borderLeft: `14px solid ${INDIGO}`, padding: "30px 34px", boxShadow: "0 44px 70px -20px rgba(50,40,160,.5)" }}><div style={{ fontSize: 48, fontWeight: 650, letterSpacing: "-.03em" }}>Sprint review</div><div style={{ fontSize: 38, marginTop: 8, color: "#4a4670" }}>Tomorrow, 10:00</div></div></At>
          : <>{P("p-m2", 230, -235, -60, -7)}{P("p-m3", 230, 235, 60, 6, 1)}</>}</React.Fragment>; })}
      {joy > 0 ? RING.map((a, n) => <At key={n} x={Math.cos(a) * mix(240, 690, joy)} y={y0 - 20 + Math.sin(a) * mix(120, 262, joy)} z={Math.sin(a) * 120} s={sp(t, 38.55 + n * 0.02, 210, 14) * joy} r={(rnd(n) - 0.5) * 18}><Person n={n} d={150} /></At>) : null}
    </Space>
    <Say t={t} y={-400} size={120} out={39.35} i={40} w={[["The whole company,", 36.05], ["\n", 0], ["moving like it’s", 37.1], ["day one.", 37.85, VIOLET]]} />
  </>);
};

// ---------- 40 to 45: somebody new joins, and the price does not blink
const NT = [40.75, 42.25, 42.5, 42.75, 43.0, 43.25, 43.5, 43.75, 44.0, 44.12, 44.25];
const Price: React.FC<{ t: number }> = ({ t }) => {
  const n0 = NT.filter((x) => t >= x + 0.3).length, good = sp(t, 41.5, 300, 13), zoom = k(t, 42.2, 44.4, 1, 1.16, E.sine), m = sp(t, 39.85, 130, 13);
  return (<><Paper t={t} tone="indigo" /><Space>
      <At y={110 + (1 - m) * 700} s={zoom}><Mas w={470} id="pr" look={[on(t, 40.75, 41.4) ? 3 : 0, on(t, 40.75, 41.2) ? -2 : 0]} sq={beat(t, 41.05) * 0.12} lid={0} happy={on(t, 41.5, 42.1)} />
        <div style={{ position: "absolute", left: "50%", top: 330, transform: `translateX(-50%) rotate(${-4 + beat(t, 41.05) * 5}deg)`, transformOrigin: "50% -60px" }}><div style={{ position: "absolute", left: "50%", top: -46, width: 5, height: 60, background: "#fff" }} /><div style={{ background: "#fff", borderRadius: 30, padding: "18px 42px", fontSize: 84, fontWeight: 750, letterSpacing: "-.06em", color: VIOLET, whiteSpace: "nowrap", boxShadow: "0 30px 50px -16px rgba(20,14,90,.7)" }}>1 price</div></div></At>
      {NT.map((a, n) => { if (t < a) return null; const side = n % 2 ? -1 : 1, c = Math.floor(n / 2), X = side * (430 + (c % 3) * 190), Y = 330 - Math.floor(c / 3) * 175 - (c % 3) * 8, u = k(t, a, a + 0.32, 0, 1, E.in3), b = beat(t, a + 0.32) * -26; return <At key={n} x={X} y={mix(-800, Y, u) + b} r={(1 - u) * side * 60} sy={1 - Math.abs(beat(t, a + 0.32)) * 0.12}><Person n={(n * 5 + 2) % 16} d={176} /></At>; })}
      {t > 42.2 ? <At x={690} y={-205} z={120} s={0.93 * sp(t, 42.3, 200, 15)}><div style={{ textAlign: "center", color: "#fff" }}><div style={{ fontSize: 170, fontWeight: 750, letterSpacing: "-.06em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>+{n0}</div><div style={{ fontSize: 40, fontWeight: 500, color: "#d9d6ff" }}>new people</div></div></At> : null}
    </Space>
    <Say t={t} y={-370} size={138} color="#fff" out={41.36} w={[["Somebody", 40.05], ["new", 40.4], ["joins?", 40.65, "#CFCBFF"]]} />
    {on(t, 41.5, 42.25) ? <div style={{ position: "absolute", left: 0, right: 0, top: 20, textAlign: "center", fontSize: 300, fontWeight: 800, letterSpacing: "-.065em", color: "#fff", transform: `scale(${0.5 + good * 0.5}) rotate(${(1 - good) * -8}deg)`, opacity: k(t, 41.5, 41.56) * (1 - k(t, 42.12, 42.25)) }}>Good!</div> : null}
    <Say t={t} y={-400} size={122} color="#fff" out={44.65} w={[["The price", 42.35], ["doesn’t", 42.75], ["even", 43.05], ["blink.", 43.32, "#CFCBFF"]]} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", fontSize: 26, color: "#d9d6ff", opacity: k(t, 42.6, 43) }}>One price for the plan, up to its member limit</div></>);
};

// ---------- 45 to 49.2: somebody leaves, and so does their access
const Leave: React.FC<{ t: number }> = ({ t }) => {
  const T5 = ["chat", "files", "mail", "tasks", "cal"], inn = k(t, 44.75, 45.5), away = k(t, 47.55, 48.5, 0, 1, E.in3), fx = -330 - away * 1100;
  return (<><Paper t={t} tone="dark" />
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{T5.map((_, n) => { const a = -0.95 + n * 0.475, x = 960 + fx + Math.cos(a) * 330, y = 640 + Math.sin(a) * 330, c = 46.72 + n * 0.14, q = k(t, 45.25 + n * 0.09, 45.6 + n * 0.09), cut = t > c; return cut ? null : <line key={n} x1={960 + fx} y1={640} x2={mix(960 + fx, x, q)} y2={mix(640, y, q)} stroke="#8F88FF" strokeWidth={6} strokeLinecap="round" />; })}</svg>
    <Space p={1700}><At x={560 + (1 - inn) * 800} y={40} ry={-20 + k(t, 45, 49, 0, 8, E.lin)} rx={4} s={1.3}><Slab w={330} h={716} r={52} d={34} bezel={8} shine={mix(-30, 130, k(t, 45.6, 47))}><Scr n="share" /></Slab></At>
      <At x={fx} y={100} s={sp(t, 45.0, 170, 14)} r={away * -14}><Person n={4} d={270} gray={k(t, 46.7, 47.4)} /></At>
      {T5.map((n, i) => { const a = -0.95 + i * 0.475, c = 46.72 + i * 0.14, u = k(t, c, c + 0.42, 0, 1, E.in3), q = sp(t, 45.3 + i * 0.09, 200, 14); return u >= 1 ? null : <At key={n} x={mix(-330 + Math.cos(a) * 330 * q, 560, u)} y={mix(100 + Math.sin(a) * 330 * q, 40, u) - Math.sin(Math.PI * u) * 170} z={60} s={q * (1 - u * 0.7)} r={u * 120}><Tile n={n} d={124} /></At>; })}
      {t > 47.0 ? <At x={390} y={-20} z={150} s={mix(0.4, 1, sp(t, 47.0, 180, 15))} r={-3} o={k(t, 47.0, 47.1)}><Piece src="p-sec" w={600} r={34} glow="rgba(0,0,0,.8)" /></At> : null}</Space>
    <Say t={t} x={-850} y={-390} align="left" size={132} color="#fff" out={46.3} w={[["Somebody", 45.05], ["leaves?", 45.4, "#A7A1FF"]]} /><Say t={t} x={-850} y={-345} align="left" size={108} color="#fff" out={48.75} w={[["Their access", 46.5], ["\n", 0], ["leaves", 47.2, "#A7A1FF"], ["with them.", 47.5]]} /></>);
};

// ---------- 49.2 to 60: go
const Go: React.FC<{ t: number }> = ({ t }) => {
  const HIT: [number, number, string][] = [[49.5, 50.47, "So go."], [50.5, 51.47, "Hire."], [51.5, 52.85, "Dream bigger!"]], wide = k(t, 52.7, 53.6), tight = sp(t, 54.5, 120, 13), R = mix(mix(300, 980, wide), 390, tight), fin = k(t, 56.35, 57.0, 0, 1, E.io), cam = mix(mix(0.7, 0.84, wide), 1.12, tight) * mix(1, 0.92, fin), turn = (t - 52.7) * 0.22 + (1 - wide) * -1.4;
  return (<><Paper t={t} hue="#c4bfff" />
    <Space p={1300}>{HIT.map(([a, b], h) => on(t, a, b + 0.25) ? Array.from({ length: 15 }, (_, n) => { const an = rnd(n, h + 3) * 6.283, u = (t - a) * ((h === 2 ? 0.45 : 0.75) + rnd(n, h) * 0.4), D = 260 + 900 * E.out(Math.min(1, u)); return <At key={`${h}${n}`} x={Math.cos(an) * D * 1.2} y={Math.sin(an) * D * 0.66} z={-500 + u * 700} s={sp(t, a, 190, 15) * (0.8 + rnd(n, 9) * 0.5)} r={(rnd(n, 5) - 0.5) * 50 * u} o={1 - k(t, b - 0.12, b + 0.12)}>{h === 2 || (h === 0 && n % 2) ? <Tile n={Object.keys(IC)[(n + h) % 6]} d={130} /> : <Person n={(n + h * 4) % 16} d={158} />}</At>; }) : null)}</Space>
    {HIT.map(([a, b, s], h) => on(t, a - 0.02, b) ? <div key={h} style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", fontSize: [380, 460, 238][h], fontWeight: 800, letterSpacing: "-.07em", lineHeight: 1, color: h === 1 ? VIOLET : INK, transform: `translateY(-50%) scale(${(1.7 - 0.7 * sp(t, a - 0.02, 300, 19)) * (h === 2 ? 1 + (t - a) * 0.13 : 1 + (t - a) * 0.05)})`, opacity: k(t, a - 0.02, a + 0.04) * (1 - k(t, b - 0.08, b)), textShadow: "0 0 60px #fff, 0 0 30px #fff" }}>{s}</div> : null)}
    {t > 52.6 ? <Space><At cam y={mix(190, 215, fin)} s={cam * (1 + beat(t, 54.72) * 0.03)}>
      <At rx={TILT} r={0} s={sp(t, 52.75, 130, 15)}><Slab w={mix(330, 300, fin) * 1.0} h={620} r={48} d={34} bezel={8} shine={mix(-30, 140, k(t, 55, 56.2, 0, 1, E.sine))}><Scr n="home" /></Slab></At>
      {RING.map((a, n) => { const p = seat(a + turn, R, R * 0.92 + 40); return <At key={n} x={p.x} y={p.y - 66 - Math.max(0, beat(t, 57.02 + (n % 4) * 0.05)) * 40} z={p.z} s={sp(t, 52.8 + n * 0.03, 200, 15)}><Person n={n} d={mix(158, 142, tight)} /></At>; })}</At></Space> : null}
    <Say t={t} y={-370} size={200} out={54.38} w={[["Grow", 53.5], ["big…", 53.8, VIOLET]]} /><Say t={t} y={-390} size={200} out={56.4} w={[["Stay", 54.62], ["close.", 54.95, VIOLET]]} />
    {t > 56.7 ? <><div style={{ position: "absolute", left: 0, right: 0, top: 78, display: "flex", justifyContent: "center", alignItems: "center", gap: 34, zIndex: 30 }}><div style={{ transform: `translateY(${-(1 - sp(t, 56.75, 150, 12)) * 400}px)` }}><Mas w={210} sq={beat(t, 57.02) * 0.25} happy={on(t, 57.7, 58.4)} lid={on(t, 59.0, 59.12) ? 1 : 0} id="fn" /></div>
        <div style={{ overflow: "hidden", padding: "0 10px 30px" }}><Img src={staticFile("brand/word.svg")} style={{ height: 172, display: "block", marginTop: 14, transform: `translateY(${(1 - sp(t, 56.92, 170, 18)) * 260}px)` }} /></div></div>
      <Say t={t} y={-176} size={50} weight={550} ls={-0.025} color="#5b5877" out={70} w={[["Grow big. Stay close.", 57.6], ["On iPhone and Android.", 57.9, VIOLET]]} /></> : null}</>);
};

const Iris: React.FC<{ t: number; a: number; x?: number; y?: number; end: number; children: React.ReactNode }> = ({ t, a, x = 960, y = 540, end, children }) => { const p = k(t, a, a + 0.62, 0, 1, E.io); return p <= 0 || t > end ? null : <AbsoluteFill style={{ clipPath: p < 1 ? `circle(${p * 1240}px at ${x}px ${y}px)` : undefined }}>{children}</AbsoluteFill>; };
export const Film: React.FC = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = fps === 240 ? (Math.floor(f / 4) + (f % 4) * 0.17) / 60 : f / fps, heat = k(t, 14, 17, 0, 0.35) * k(t, 20.4, 21.2, 1, 0);
  return (<AbsoluteFill style={{ background: "#fdfcff", fontFamily: "Geist", color: INK }}><style>{`@font-face{font-family:Geist;src:url(${staticFile("fonts/geist.woff2")});font-weight:100 900}*{box-sizing:border-box}`}</style>
    {t < 40.3 ? <AbsoluteFill><Paper t={t} heat={heat} hue={on(t, 20.8, 24.5) ? "#e6e4f4" : "#cfcbff"} /><Table t={t} /><Hunt t={t} /><Bills t={t} /><Hands t={t} /><Back t={t} /><Meet t={t} /></AbsoluteFill> : null}
    <Iris t={t} a={39.55} y={600} end={45.5}><Price t={t} /></Iris><Iris t={t} a={44.62} y={600} end={49.9}><Leave t={t} /></Iris><Iris t={t} a={49.0} x={1500} y={560} end={99}><Go t={t} /></Iris>
  </AbsoluteFill>);
};
export { Img };
