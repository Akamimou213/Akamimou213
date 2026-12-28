import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT} from '../Fonts';
import {DROP} from '../lib/cues';
import {blinkAt, Mascot} from '../lib/mascot';
import {clamp, E, hash, inv, lerp, mix, press, ring, spring, track, tw} from '../lib/motion';
import {INK, Line, say, Word} from '../lib/type';
import {At, C, Face, Glyph, PH, PW, TabBar, Txt} from '../ui/kit';
import {Phone, project, Rig, Sharp} from '../ui/phone';
import {Bubble, ChatMeet, ChatTask, FILE, Files, Inbox, JOIN, MailRow, MAILROW, Meeting, PageArt, PEOPLE, Person, REQ, Share, TaskCard, TILE} from '../ui/screens';
import {ACC, Access, APPS, ART, BoardPhone, CalendarPhone, ChatFirst, DAY, Due, FileThread, Home, HomeApps, INVITE, MembersLive, MEMP, MEMY, SLOT, TASK, TEAMP, TeamLive, TEAMY, WS} from './screens';

export const VW = 1080, VH = 1920;
type R4 = {x: number; y: number; w: number; h: number; r?: number};
const mixR = (a: R4, b: R4, u: number): Required<R4> => ({x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, u), h: lerp(a.h, b.h, u), r: lerp(a.r ?? 0, b.r ?? 0, u)});
const FULL: R4 = {x: 0, y: 0, w: PW, h: PH, r: 0};

// ---------- the clock of the picture (voice times come from lib/cues.ts)
const HIRE1 = 0.7, SEAT1 = 2.3, HIRE10 = Array.from({length: 10}, (_, i) => 3.14 + i * 0.052), SEAT10 = Array.from({length: 10}, (_, i) => 4.2 + i * 0.07), CLEAR = 5.06;
const OUTAPP = [5.62, 5.94, 6.5, 6.9, 7.26];
const HOME = 10.3, OPENWS = 11.72, TAPFILE = 16.52, MAIL = 20.46, TAPMAIL = 21.4, HOLD = 23.36, PICK = 24.02, LAND = 25.08, FACE = 25.5, DATE = 26.3, DUE = 26.84;
const TAPJOIN = 29.62, MEMBERS = 31.3, CROWD = [33.36, 33.44, 33.52, 33.6, 33.68], SLAM = 35.17, ONE = 37.44, TEN = Array.from({length: 10}, (_, i) => 38.34 + i * 0.052);
const HIT2 = 40.3, LOCK = 42.94, LIGHT2 = 44.0, WHO = 45.02, WHAT = 45.72, VIEWER = 46.3, WHEN = 47.62, FINAL = 49.2, NEXT = 50.62, LOGO = 51.08;
export const V = {HIRE1, SEAT1, HIRE10, SEAT10, CLEAR, OUTAPP, HOME, OPENWS, TAPFILE, MAIL, TAPMAIL, HOLD, PICK, LAND, FACE, DATE, DUE, TAPJOIN, MEMBERS, CROWD, SLAM, ONE, TEN, HIT2, LOCK, LIGHT2, WHO, WHAT, VIEWER, WHEN, FINAL, NEXT, LOGO};

// ---------- one camera. A shot puts one point of the app on one point of the frame.
const shot = (s: number, px: number, py: number, x: number, y: number) => ({s, x: x - (px - PW / 2) * s, y: y - (py - PH / 2) * s});
const TEXT = shot(2.2, 201, 0, 540, 439), WIDE = shot(1.6, 201, 0, 540, 430), CLOSE = shot(2.85, 201, 330, 540, 930), LOW = shot(2.85, 201, 566, 540, 960), FACES = shot(2.76, 201, 432, 540, 960), TALL = shot(2.32, 201, 0, 540, 262), END = shot(2.2, 201, 0, 540, 884);
const CAM: [number, typeof TEXT, number, number][] = [
  [0, TEXT, 0, 0], [1.2, WIDE, 60, 15.5], [9.98, TEXT, 90, 19], [12.06, CLOSE, 70, 16.8], [13.86, TEXT, 90, 19], [15.6, LOW, 80, 18], [16.58, TEXT, 90, 19],
  [27.5, CLOSE, 70, 16.8], [29.14, TEXT, 110, 21], [30.4, FACES, 80, 18], [31.24, TALL, 60, 15.5], [32.72, TEXT, 90, 19], [48.98, END, 70, 16.8]];
const HITS: [number, number][] = [[SEAT1, 20], ...SEAT10.map((a) => [a, 9] as [number, number]), [DROP, 64], [LAND, 10], [SLAM, 48], [HIT2, 44], [LOCK, 18]];
const TILT: [number, number, number][] = [[0, 9, -20], [0.04, 0, 0], [DROP - 0.02, 0, 0]];
export const rig = (t: number): Rig => {
  const f = (k: 's' | 'x' | 'y') => track(t, CAM.map(([a, q, c, d]) => [a, q[k], c, d]), 80, 18);
  const jolt = HITS.reduce((p, [a, n]) => p + (t > a ? n * Math.exp(-9 * (t - a)) * Math.sin(38 * (t - a)) : 0), 0);
  const kick = (a: number, n: number) => t > a ? n * Math.exp(-6 * (t - a)) * Math.sin(17 * (t - a)) : 0;
  const z = (q: number) => Math.abs(q) < 0.03 ? 0 : q;
  return {s: f('s'), x: f('x'), y: f('y') + jolt, rx: z(track(t, TILT.map(([a, x]) => [a, x]), 26, 9.4) - kick(DROP, 13) - kick(SLAM, 9) - kick(HIT2, 9)), ry: z(track(t, TILT.map(([a, , y]) => [a, y]), 26, 9.4)), rz: z(kick(SEAT1, 2.2) + SEAT10.reduce((p, a, i) => p + kick(a, i % 2 ? 0.8 : -0.8), 0) + kick(DROP, -1.6))};
};
// Something from the app, drawn on top of the phone, in the app's own units.
const Out: React.FC<{g: Rig; x: number; y: number; k?: number; rot?: number; o?: number; children: React.ReactNode}> = ({g, x, y, k = 1, rot, o, children}) => { const [X, Y] = project(g, x, y); return <Sharp x={X} y={Y} k={g.s * k} rot={rot} o={o}>{children}</Sharp>; };

// ---------- screen changes, all made the way a phone makes them
const Push: React.FC<{t: number; a: number; d?: number; dir?: 1 | -1; axis?: 'x' | 'y'; under: React.ReactNode; children: React.ReactNode}> = ({t, a, d = 0.42, dir = 1, axis = 'x', under, children}) => {
  const u = tw(t, a, a + d, E.outQuint), L = axis === 'x' ? PW : PH, m = (v: number) => axis === 'x' ? `translateX(${v}px)` : `translateY(${v}px)`;
  if (u <= 0) return <>{under}</>;
  if (u >= 1) return <>{children}</>;
  return <><div style={{position: 'absolute', inset: 0, transform: m(-dir * u * L * 0.3), filter: `brightness(${1 - 0.1 * u})`}}>{under}</div><div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: m(dir * (1 - u) * L), boxShadow: '0 0 40px rgba(20,16,60,.25)'}}>{children}</div></>;
};
// A thing that was tapped grows until it is the next screen.
const Grow: React.FC<{t: number; a: number; d?: number; from: R4; tint: string; under: React.ReactNode; children: React.ReactNode}> = ({t, a, d = 0.46, from, tint, under, children}) => {
  const u = tw(t, a, a + d, E.inOutQuint), q = mixR(from, {...FULL, r: 50}, u);
  if (u <= 0) return <>{under}</>;
  if (u >= 1) return <>{children}</>;
  return <>{under}<div style={{position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, borderRadius: q.r, overflow: 'hidden', background: tint}}><div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: `scale(${q.w / PW})`, transformOrigin: '0 0', opacity: inv(0.25, 0.6, u)}}>{children}</div></div></>;
};
const VIOLET = 'linear-gradient(180deg,#665EFF 0%,#5147F2 100%)';

const Screen: React.FC<{t: number}> = ({t}) => {
  if (t < DROP + 0.7) {
    const u = tw(t, 5.12, 5.5, E.inOutCubic), R = 1500 * E.outExpo(inv(DROP, DROP + 0.5, t));
    return <><HomeApps t={t} out={OUTAPP} />{u < 1 && <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transform: `translateY(${-40 * u}px) scale(${lerp(1, 0.16, u)})`, borderRadius: 50 * u * 3, overflow: 'hidden', opacity: 1 - inv(0.7, 1, u)}}><TeamLive t={t} adds={[HIRE1, ...HIRE10]} tap={0.4} /></div>}{t > DROP && <div style={{position: 'absolute', inset: 0, background: VIOLET, clipPath: `circle(${R}px at 201px 560px)`}} />}</>;
  }
  if (t < 12.3) {
    const u = tw(t, 10.12, 10.52, E.inOutQuint), q = mixR(FULL, {x: 14, y: WS(0), w: 40, h: 40, r: 10}, u);
    const home = <><Home t={t} born={HOME} tap={OPENWS} />{u < 1 && <div style={{position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, borderRadius: lerp(50, 10, u), background: VIOLET, opacity: 1 - inv(0.9, 1, u)}} />}</>;
    return <Grow t={t} a={OPENWS + 0.03} from={{x: 14, y: WS(0), w: 374, h: 62, r: 16}} tint="#fff" under={home}><ChatFirst t={t} mine={12.38} pic={12.64} theirs={13.42} third={14.5} /></Grow>;
  }
  if (t < 16.56) {
    const bar = <div style={{position: 'absolute', inset: 0}}><TabBar t={t} keys={[[0, 1], [15.84, 0]]} /></div>;
    return <><Push t={t} a={15.86} d={0.44} dir={-1} under={<ChatFirst t={t} mine={12.38} pic={12.64} theirs={13.42} third={14.5} />}><Files t={t} tap={TAPFILE} /></Push>{bar}</>;
  }
  if (t < 22.5) {
    const u = tw(t, TAPFILE + 0.04, 17.02, E.inOutQuint), q = mixR({...FILE, r: 10}, {...ART, r: 18}, u);
    const file = u < 1 ? <><Files t={t} tap={TAPFILE} gone={1} /><div style={{position: 'absolute', inset: 0, opacity: inv(0.15, 0.55, u)}}><FileThread t={t} born={[17.52, 18.08, 18.72]} art={false} /></div><div style={{position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, borderRadius: q.r, overflow: 'hidden', boxShadow: `0 ${20 * Math.sin(Math.PI * u)}px ${50 * Math.sin(Math.PI * u)}px rgba(44,34,130,.3), inset 0 0 0 1px ${C.line}`}}><PageArt w={q.w} h={Math.max(q.h, q.w * 0.7)} /></div></> : <FileThread t={t} born={[17.52, 18.08, 18.72]} />;
    return <Push t={t} a={TAPMAIL + 0.04} d={0.4} axis="y" under={file}><Inbox hide={t < 21.82 ? [0] : []} /></Push>;
  }
  if (t < 24.5) return <Push t={t} a={22.52} under={<Inbox />}><ChatTask t={t} hold={HOLD} pick={PICK} gone={t > PICK + 0.12 ? 1 : 0} /></Push>;
  if (t < 26.32) return <Push t={t} a={24.5} under={<ChatTask t={t} hold={HOLD} pick={PICK} gone={1} />}><BoardPhone t={t} land={LAND} date={DATE} /></Push>;
  if (t < 27.4) return <Push t={t} a={26.34} d={0.4} axis="y" under={<BoardPhone t={t} land={LAND} date={DATE} />}><CalendarPhone t={t} land={DUE} /></Push>;
  if (t < MEMBERS + 0.02) return <Grow t={t} a={TAPJOIN + 0.03} d={0.42} from={{...JOIN, r: 10}} tint={mix(C.ind, '#17171A', inv(TAPJOIN + 0.05, TAPJOIN + 0.2, t))} under={<Push t={t} a={27.42} dir={-1} under={<CalendarPhone t={t} land={DUE} />}><><ChatMeet t={t} born={28.3} tap={TAPJOIN} />{t > 28.86 && <><Face n="lucas" x={29} y={501} d={24 * spring(t, 28.86, 300, 20)} /><Txt x={49} y={495} s={13.2} w={520} c={C.mute}>Lucas Zoe</Txt><Bubble x={49} y={510} w={122} text={['Joining now']} s={spring(t, 28.86, 300, 21)} /></>}</></Push>}><Meeting t={t} born={29.82} /></Grow>;
  if (t < 40.1) return <><MembersLive t={t} adds={[ONE, ...TEN]} born={MEMBERS + 0.16} faces={MEMBERS + 0.66} />{t < MEMBERS + 0.4 && <div style={{position: 'absolute', inset: 0, opacity: 1 - inv(MEMBERS + 0.02, MEMBERS + 0.2, t)}}><Meeting t={t} born={0} hide /></div>}</>;
  if (t < 44.02) return <Push t={t} a={40.12} d={0.4} under={<MembersLive t={t} adds={[ONE, ...TEN]} born={0} faces={0} />}><FileThread t={t} born={[0, 0, 0]} lock={42.36} /></Push>;
  if (t < 46.7) return <Push t={t} a={44.02} d={0.4} under={<FileThread t={t} born={[0, 0, 0]} lock={42.36} />}><Access t={t} add={WHO} open={WHAT} pick={VIEWER} button={44.5} /></Push>;
  const share = <Share t={t} email={0} restrict={0} dl={0} chat={0} exp={WHEN} scroll={262} />;
  if (t < 49.1) return <Push t={t} a={46.72} under={<Access t={t} add={WHO} open={WHAT} pick={VIEWER} button={44.5} />}>{share}</Push>;
  return <Push t={t} a={49.12} dir={-1} under={share}><Home t={t} born={0} add={NEXT} /></Push>;
};

// ---------- the bill: heavy blocks that come out of each new person and never enter the app
const SeatTile: React.FC<{x: number; y: number; s: number; r: number; sq?: number; blur?: number}> = ({x, y, s, r, sq = 0, blur = 0}) => (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(${r}deg) scale(${1 + sq * 0.6},${1 - sq})`, transformOrigin: '50% 100%', filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: s * 0.2, background: '#0A0818', transform: `translateY(${s * 0.09}px)`, boxShadow: `0 ${s * 0.16}px ${s * 0.3}px rgba(14,10,46,.42)`}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: s * 0.2, background: 'linear-gradient(160deg,#322D5E 0%,#1B1738 42%,#141029 100%)', boxShadow: `inset 0 ${s * 0.012}px 0 rgba(255,255,255,.28)`, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: s * 0.02}}>
      <span style={{fontSize: s * 0.46, fontWeight: 660, lineHeight: 1, letterSpacing: '-0.04em'}}>$</span><span style={{fontSize: s * 0.2, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.03em', color: '#CBC7F2', whiteSpace: 'nowrap'}}>1 seat</span>
    </div>
  </div>
);
const PILE: [number, number, number, number][] = [[946, 1720, 336, 9], [560, 1800, 344, -4], [190, 1780, 340, 7], [750, 1530, 318, -8], [330, 1520, 312, 5], [70, 1500, 300, -11], [1010, 1410, 296, 8], [560, 1330, 300, -5], [160, 1230, 284, 8], [880, 1180, 288, -9]];
const Bill: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < 1.7 || t > 5.95) return null;
  const drop = (i: number) => { const u = Math.max(0, t - CLEAR - i * 0.018); return 3400 * u * u; };
  const one = () => {
    const a = SEAT1 - 0.52, u = inv(a, SEAT1, t), [x0, y0] = project(g, 330, TEAMY + 33), shove = spring(t, 4.02, 160, 20);
    const s = lerp(70, 440, E.outCubic(u)), x = lerp(x0, 790, u), y = lerp(y0, 1420, u * u) - 330 * 4 * u * (1 - u) * 0.5;
    return <SeatTile key="one" x={lerp(x, 850, shove)} y={lerp(y, 1850, shove) + drop(0)} s={lerp(s, 330, shove)} r={lerp(lerp(-60, 8, u), -5, shove) + drop(0) * 0.02} sq={ring(t, SEAT1, 0.16, 24, 9)} />;
  };
  return <>{t >= 1.78 && one()}{PILE.map(([x, y, s, r], i) => {
    const l = SEAT10[i], a = l - 0.44, u = inv(a, l, t); if (t < a) return null;
    const [x0, y0] = project(g, 330, TEAMY + 33 + (9 - i) * TEAMP * 0.6), d = drop(10 - i);
    return <SeatTile key={i} x={lerp(x0, x, u)} y={lerp(y0, y, u * u) - 300 * 4 * u * (1 - u) * 0.6 + d} s={lerp(50, s, E.outCubic(u))} r={lerp(r + (i % 2 ? 150 : -150), r, u) + d * (i % 2 ? 0.03 : -0.03)} sq={ring(t, l, 0.14, 26, 10)} />;
  })}</>;
};
// The same blocks try to come back. The mascot throws them out.
const CR: [number, number, number, number, number][] = [[80, 1330, 280, -14, 0], [1006, 1230, 270, 12, 0], [120, 1690, 330, 10, 2], [980, 1640, 340, -12, 2], [540, 1800, 300, 4, 0]];
const Crowd: React.FC<{t: number}> = ({t}) => t < 33 || t > SLAM + 0.7 ? null : <>{CR.map(([x, y, s, r, b], i) => {
  const side = x < 540 ? -1 : 1, u = tw(t, CROWD[i] - 0.34, CROWD[i], E.inCubic), h = Math.max(0, t - SLAM - 0.01), dx = i === 4 ? 0.12 : side, dy = i === 4 ? 1 : (y - 1500) / 700 - 0.35;
  return u <= 0 ? null : <SeatTile key={i} x={lerp(x + (i === 4 ? 0 : side * 620), x, u) + dx * 2500 * h} y={lerp(y + (i === 4 ? 700 : 0), y, u) + dy * 2000 * h + 900 * h * h} s={s * (1 + h * 0.8)} r={lerp(r + side * 60, r, u) + side * 520 * h} sq={ring(t, CROWD[i], 0.14, 26, 10)} blur={b + h * 14} />;
})}</>;

// ---------- each app icon leaves the phone and becomes a loose piece of the project
const CARD: [number, boolean, number, number, string, string][] = [[690, true, -4, 700, 'Homepage design', 'The file, in one app'], [914, false, 3, 720, 'Make the logo bigger', 'The feedback, in another'], [1138, true, 3, 640, 'Re: Homepage', 'The email, in your inbox'], [1362, false, -3, 680, 'Finalize the copy', 'The task, on a list'], [1586, true, -2, 660, 'Client check-in', 'The call, behind a link']];
const Pieces: React.FC<{t: number; g: Rig}> = ({t, g}) => t < OUTAPP[0] || t > DROP + 0.5 ? null : <>{CARD.map(([y, left, r, w, a, b], i) => {
  const t0 = OUTAPP[i]; if (t < t0) return null;
  const p = spring(t, t0, 150, 17), [ix, iy] = project(g, APPS[i][2], APPS[i][3]), k0 = 88 * g.s, open = clamp(spring(t, t0 + 0.05, 130, 19));
  const drift = E.inOutCubic(inv(7.2, 8.5, t)), lean = E.inCubic(inv(8.3, DROP, t)), h = Math.max(0, t - DROP), side = left ? -1 : 1;
  const W = lerp(k0, w, open), H = lerp(k0, 184, open), X = lerp(ix, left ? 54 + w / 2 : 1026 - w / 2, p) + side * 34 * drift - side * 46 * lean, Y = lerp(iy, y, p) + (y - 1138) * (0.07 * drift - 0.12 * lean);
  const dx = side * 0.9, dy = (y - 1400) / 520;
  return (
    <div key={i} style={{position: 'absolute', left: X - W / 2 + dx * 2900 * h, top: Y - H / 2 + dy * 2100 * h, width: W, height: H, borderRadius: lerp(35, 44, open), background: `rgba(255,255,255,${inv(0, 0.15, open)})`, boxShadow: `0 30px 60px rgba(20,16,50,${0.24 * open}), 0 6px 14px rgba(20,16,50,${0.1 * open})`, transform: `rotate(${r * p * (1 + 1.5 * drift) + side * 420 * h}deg)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: lerp(0, 26, open), top: lerp(0, 26, open), width: lerp(k0, 132, open), height: lerp(k0, 132, open), borderRadius: 34, background: '#17142F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Glyph n={APPS[i][0]} s={66} c="#fff" k="#17142F" /></div>
      <div style={{position: 'absolute', left: 190, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, whiteSpace: 'nowrap', letterSpacing: '-0.03em', lineHeight: 1, opacity: inv(0.35, 0.8, open), transform: `translateX(${(1 - open) * 60}px)`}}><span style={{fontSize: 48, fontWeight: 660, color: INK}}>{a}</span><span style={{fontSize: 35, fontWeight: 480, color: '#6B6890'}}>{b}</span></div>
    </div>
  );
})}</>;

// ---------- things that leave the screen and come back as the next thing
const mailRect = (t: number) => { const u = spring(t, MAIL, 210, 21), v = tw(t, TAPMAIL + 0.02, 21.78, E.inOutQuint); return {q: mixR(mixR({x: 135, y: 11, w: 131, h: 39, r: 20}, {x: -18, y: 74, w: 438, h: 100, r: 30}, u), {x: 0, y: MAILROW(0), w: 402, h: 92, r: 0}, v), u, v}; };
const MailDrop: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < MAIL || t > 21.82) return null;
  const {q, u, v} = mailRect(t), k = press(t, TAPMAIL, 0.05);
  return <Out g={g} x={q.x} y={q.y}><div style={{position: 'absolute', left: 0, top: 0, width: q.w, height: q.h, borderRadius: q.r, overflow: 'hidden', background: mix('#000000', '#FFFFFF', inv(0.1, 0.5, u)), transform: `scale(${k})`, boxShadow: `0 ${26 * (1 - v)}px ${60 * (1 - v)}px rgba(30,22,90,.34), inset 0 0 0 1px ${C.line}`}}><div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${q.w / 402})`, transformOrigin: '0 0', opacity: inv(0.35, 0.8, u)}}><MailRow i={0} hot={0.55 * (1 - v)} /></div></div></Out>;
};
// a message is lifted off the chat, turns into a card and is dropped on the board
const cardRect = (t: number) => { const a = tw(t, PICK + 0.12, 24.5, E.outQuart), b = tw(t, 24.72, LAND, E.inCubic); return {q: mixR(mixR({...REQ, r: 18}, {x: 28, y: 292, w: 346, h: 166, r: 18}, a), {...SLOT, r: 14}, b), a, b}; };
const Lift: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < PICK + 0.12 || t >= LAND) return null;
  const {q, a, b} = cardRect(t), c = inv(24.2, 24.38, t);
  return <Out g={g} x={q.x} y={q.y} rot={-3.4 * a * (1 - b)}><div style={{position: 'absolute', left: 0, top: 0, width: q.w, height: q.h, borderRadius: q.r, background: '#fff', overflow: 'hidden', boxShadow: `0 ${34 * a * (1 - b * 0.8)}px ${70 * a * (1 - b * 0.7)}px rgba(44,34,130,.36), inset 0 0 0 1px ${C.line}`}}>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - c}}>{['Could you finalize the homepage', 'copy by Wednesday?'].map((l, i) => <div key={i} style={{position: 'absolute', left: 14, top: 10 + i * 22, fontSize: 15.6, lineHeight: '22px', whiteSpace: 'nowrap', letterSpacing: '-0.012em', color: C.ink}}>{l}</div>)}</div>
    <div style={{position: 'absolute', left: 0, top: 0, opacity: c, transform: `scale(${q.w / 276})`, transformOrigin: '0 0'}}><TaskCard q={TASK} face={0} /></div>
  </div></Out>;
};
const Owner: React.FC<{t: number; g: Rig}> = ({t, g}) => { if (t < FACE || t > 26.62) return null; const p = spring(t, FACE, 260, 17), o = tw(t, 26.36, 26.6, E.inCubic); return <Out g={g} x={SLOT.x + 226} y={SLOT.y + 104 - 700 * o}><At x={0} y={0} s={p * (1 - o * 0.3)}><div style={{position: 'relative', width: 104, height: 104, borderRadius: 52, boxShadow: '0 16px 34px rgba(44,34,130,.4)'}}><Face n="lucas" x={52} y={52} d={92} ring={C.vio} /></div></At></Out>; };
const DateFly: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < DATE || t > 27.44) return null;
  const u = spring(t, DATE, 240, 20), v = tw(t, 26.52, DUE, E.inCubic), q = mixR(mixR({x: SLOT.x + 75, y: SLOT.y + 43, w: 66, h: 32, r: 16}, {x: 116, y: 330, w: 170, h: 78, r: 39}, u), {...DAY, r: 16}, v), away = tw(t, 27.42, 27.44);
  return <Out g={g} x={q.x} y={q.y} rot={4 * u * (1 - v)} o={1 - away}><div style={{position: 'absolute', left: 0, top: 0, width: q.w, height: q.h, borderRadius: q.r, overflow: 'hidden', background: mix('#F3F4F6', '#5950FF', inv(0, 0.5, u)), boxShadow: `0 ${24 * u}px ${50 * u}px rgba(60,50,190,${0.38 - 0.1 * v})`, transform: `scale(${1 + ring(t, DUE, 0.09, 26, 9)})`}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: lerp(12.6, 33, clamp(u)), fontWeight: 620, letterSpacing: '-0.03em', color: mix('#3F3D56', '#FFFFFF', inv(0, 0.5, u)), whiteSpace: 'nowrap', opacity: 1 - inv(0.45, 0.8, v)}}>Jan 13</div>
    <div style={{position: 'absolute', inset: 0, opacity: inv(0.6, 1, v)}}><Due /></div>
  </div></Out>;
};
// faces of the call become the people in the list
const Faces: React.FC<{t: number; g: Rig}> = ({t, g}) => t < MEMBERS + 0.02 || t > MEMBERS + 0.68 ? null : <>{PEOPLE.map(([n, name], i) => { const q = TILE(i), u = tw(t, MEMBERS + 0.02 + i * 0.04, MEMBERS + 0.52 + i * 0.04, E.inOutCubic), r = mixR({...q, r: 18}, {x: 28, y: MEMY + i * MEMP + 11, w: 40, h: 40, r: 20}, u); return <Out key={n} g={g} x={r.x} y={r.y}><Person n={n} w={r.w} h={r.h} r={r.r} name={name} label={1 - inv(0, 0.3, u)} /></Out>; })}</>;

// ---------- the lock. It closes because the mascot lands on it, then it becomes the Invite button.
const Lock: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < 42.3 || t > 44.52) return null;
  const p = spring(t, 42.34, 200, 18), shut = t < LOCK ? 0 : 1, u = tw(t, LIGHT2 + 0.06, 44.48, E.inOutQuint), sq = ring(t, LOCK, 0.12, 24, 9), q = mixR({x: 101, y: 420, w: 200, h: 164, r: 46}, {...INVITE, r: 18}, u);
  const up = lerp(34, 0, shut), so = 1 - inv(0.05, 0.3, u);
  return <Out g={g} x={201} y={584}><div style={{position: 'absolute', left: -201, top: -584, width: PW, height: PH, transform: `scale(${p * (1 + sq * 0.6)},${p * (1 - sq)})`, transformOrigin: '201px 584px'}}>
    <svg style={{position: 'absolute', left: 131, top: 316 - up, opacity: so}} width={140} height={150} viewBox="0 0 140 150"><path d="M22 146V68a48 48 0 0 1 96 0v78" fill="none" stroke="#2E2799" strokeWidth={27} /><path d="M22 146V68a48 48 0 0 1 96 0v78" fill="none" stroke="#8B84FF" strokeWidth={9} strokeLinecap="round" transform="translate(-3 -3)" opacity={0.8} /></svg>
    <div style={{position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, borderRadius: q.r, background: u > 0 ? mix('#5950FF', '#433CC5', u) : 'linear-gradient(160deg,#7C75FF,#5147F0)', boxShadow: `0 ${26 * (1 - u)}px ${56 * (1 - u)}px rgba(40,30,160,.42)`, opacity: 1}}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', opacity: so}}><svg width={44} height={70} viewBox="0 0 44 70"><circle cx={22} cy={20} r={17} fill="#fff" /><path d="M16 28h12l5 36H11z" fill="#fff" /></svg></div></div>
  </div></Out>;
};

// ---------- words. One short line above the phone; the picture under it says the same thing.
const Y = 262, Y1 = 206, Y2 = 322;
const Slam: React.FC<{t: number; a: number; out: number; s: string; size: number; y?: number; c?: string; from?: number}> = ({t, a, out, s, size, y = Y, c = INK, from = 1.2}) => {
  if (t < a || t > out + 0.2) return null;
  const p = spring(t, a, 420, 24), o = E.inCubic(inv(out, out + 0.2, t));
  return <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%,-50%) translateY(${-150 * o}px) scale(${lerp(from, 1, p)})`, opacity: (1 - o) * clamp((t - a) / 0.03), fontSize: size, fontWeight: 660, letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', color: c}}>{s}</div>;
};
// lines that replace each other like a counter: the old one rolls up, the next one follows it
const Roll: React.FC<{t: number; keys: [number, string, number][]; out: number; y?: number; c?: string}> = ({t, keys, out, y = Y, c = INK}) => t < keys[0][0] || t > out + 0.3 ? null : (
  <div style={{position: 'absolute', left: 0, width: VW, top: y - 120, height: 240, overflow: 'hidden', maskImage: 'linear-gradient(180deg,transparent 0,#000 22%,#000 78%,transparent 100%)', WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 22%,#000 78%,transparent 100%)'}}>
    {keys.map(([a, s, size], i) => { const n = keys[i + 1]?.[0] ?? out, p = spring(t, a, 260, 24), q = E.inOutCubic(inv(n - 0.02, n + 0.2, t)); return t < a || q >= 1 ? null : <div key={i} style={{position: 'absolute', left: 540, top: 120, transform: `translate(-50%,-50%) translateY(${(1 - p) * 190 - q * 210}px)`, fontSize: size, fontWeight: 660, letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', color: c}}>{s}</div>; })}
  </div>
);
const em = (w: string) => [...w].reduce((q, c) => q + ('ilj.,\'!'.includes(c) ? 0.27 : 'tfr1'.includes(c) ? 0.38 : 'mw'.includes(c) ? 0.84 : c < 'a' ? 0.7 : 0.57), 0.2);
const L: React.FC<{t: number; w: Word[]; size: number; y?: number; out: number; white?: boolean; dir?: [number, number]}> = ({t, w, size, y = Y, out, white, dir}) => {
  const wide = w.map((q) => em(q.w) * size * 0.95), all = wide.reduce((p, q) => p + q, 0), now = w.reduce((p, q, i) => p + wide[i] * (i ? spring(t, q.t - 0.2, 420, 40) : 1), 0);
  return <Line t={t} words={w} size={size} x={540 + (all - now) / 2} y={y} out={out} od={0.22} outDir={dir} weight={660} {...(white ? {wet: '#B7B1FF', dry: '#FFFFFF'} : {})} />;
};
const Scatter: React.FC<{t: number}> = ({t}) => t < 6.62 || t > DROP ? null : <div style={{position: 'absolute', left: 540, top: Y, transform: 'translate(-50%,-50%)', whiteSpace: 'pre', fontSize: 186, fontWeight: 660, letterSpacing: '-0.05em', lineHeight: 1}}>{[...'Scattered'].map((l, i) => { const p = spring(t, 6.64 + i * 0.018, 260, 22), u = E.inOutCubic(inv(6.95, 8.4, t)), v = E.inCubic(inv(8.42, DROP - 0.04, t)); return <span key={i} style={{display: 'inline-block', opacity: t > 6.64 + i * 0.018 ? 1 - v : 0, color: mix('#5950FF', INK, inv(6.8 + i * 0.03, 7.15 + i * 0.03, t)), transform: `translate(${(i - 4) * 5 * u}px,${(1 - p) * 90 + (hash(i + 20) - 0.5) * 120 * u - 120 * v}px) rotate(${(hash(i + 41) - 0.5) * 52 * u}deg)`}}>{l}</span>; })}</div>;

const Words: React.FC<{t: number}> = ({t}) => {
  const n = SEAT10.filter((a) => t >= a).length, bump = 1 + 0.07 * Math.max(0, ...SEAT10.map((a) => Math.sin(Math.PI * inv(a, a + 0.12, t))));
  return (
    <>
      {t < 2.4 && <L t={t + 5} w={say('Hire 1 person', 0, 0)} size={150} out={7.06} />}
      <Slam t={t} a={SEAT1} out={2.74} s="+1 seat" size={220} />
      <Slam t={t} a={2.98} out={4.02} s="Hire 10" size={220} />
      {t >= SEAT10[0] && t < 5.3 && <div style={{position: 'absolute', left: 540, top: Y, transform: `translate(-50%,-50%) translateY(${-170 * E.inCubic(inv(5.04, 5.26, t))}px) scale(${bump})`, opacity: 1 - inv(5.1, 5.26, t), fontSize: 214, fontWeight: 660, letterSpacing: '-0.05em', lineHeight: 1, whiteSpace: 'nowrap', color: INK}}>+{n} {n === 1 ? 'seat' : 'seats'}</div>}
      <L t={t} w={say('Your client work', [5.34, 5.5, 5.68])} size={132} out={6.42} />
      <Scatter t={t} />
      <L t={t} w={say('Meet Drumee', [8.95, 9.3])} size={160} out={9.7} white />
      <L t={t} w={say('The workspace', [10.2, 10.5])} size={124} y={Y1} out={11.66} white /><L t={t} w={say('for client work', [10.86, 11.1, 11.36])} size={124} y={Y2} out={11.68} white />
      <L t={t} w={say('Together', [14.06])} size={124} y={Y1} out={15.4} /><L t={t} w={say('in one place', [14.34, 14.54, 14.86])} size={124} y={Y2} out={15.42} />
      <L t={t} w={say('The whole', [17.2, 17.34])} size={124} y={Y1} out={19.9} /><L t={t} w={say('conversation', [17.56])} size={124} y={Y2} out={19.92} />
      <L t={t} w={say('Your email', [20.58, 20.78])} size={124} y={Y1} out={22.3} /><L t={t} w={say('in here too', [21.28, 21.4, 21.76])} size={124} y={Y2} out={22.32} />
      <L t={t} w={say('Any message', [23.0, 23.34])} size={124} y={Y1} out={24.76} /><L t={t} w={say('becomes a task', [23.76, 24.04, 24.3])} size={124} y={Y2} out={24.78} />
      <Roll t={t} keys={[[25.34, "Who's on it", 176], [26.42, "When it's due", 156]]} out={27.36} />
      <L t={t} w={say('Start the meeting', [29.36, 29.56, 29.7])} size={122} out={30.32} />
      <L t={t} w={say('Not per seat', [33.4, 33.86, 34.2])} size={172} out={34.9} />
      <Slam t={t} a={SLAM} out={36.8} s="1 price" size={186} y={Y1 - 8} c="#5950FF" /><L t={t} w={say('for your whole team', [35.62, 35.8, 36.06, 36.4])} size={92} y={Y2 - 8} out={36.8} />
      <Roll t={t} keys={[[37.02, 'Hire 1', 210], [38.2, 'Hire 10', 210], [39.0, 'Same price', 178]]} out={40.12} y={240} />
      {t > 37.0 && t < 40.4 && <div style={{position: 'absolute', left: 0, right: 0, top: 372, transform: 'translateY(-50%)', textAlign: 'center', fontSize: 35, fontWeight: 520, letterSpacing: '-0.02em', color: '#5A5780', opacity: inv(37.0, 37.2, t) * (1 - inv(40.14, 40.3, t))}}>One price per plan, up to its member limit</div>}
      <L t={t} w={say("Your clients' data", [40.9, 41.1, 41.9])} size={124} out={42.72} white />
      <Slam t={t} a={LOCK} out={43.9} s="Encrypted" size={196} c="#fff" from={1.1} />
      <Roll t={t} keys={[[44.1, 'You decide', 180], [44.84, 'Who gets in', 172], [45.76, 'What they can do', 124], [47.04, 'When access ends', 118]]} out={49.0} />
      <L t={t} w={say('Run your next', [49.72, 49.94, 50.12])} size={132} y={214} out={99} /><L t={t} w={say('client project on', [50.36, 50.62, 50.94])} size={132} y={338} out={99} />
    </>
  );
};

// ---------- the mascot is the thumb: every tap, press, drop and slam in the film is one of its landings
type Step = {t: number; d: number; at: (t: number, g: Rig) => [number, number]; w: number; arc: number; hit?: number; e?: (u: number) => number};
const pt = (x: number, y: number) => (_: number, g: Rig): [number, number] => { const [a, b] = project(g, x, y); return [a, b]; };
const px = (x: number, y: number) => (): [number, number] => [x, y];
const LG = {x: 540 - 101 * 4.4, y: 426, k: 4.4}, MARK = {w: 47.7 * LG.k, x: LG.x + 23.85 * LG.k, y: LG.y + 39.1 * LG.k};
const STEPS: Step[] = [
  {t: 0, d: 0, at: px(540, -420), w: 820, arc: 0},
  {t: DROP, d: 0.34, at: px(540, 1420), w: 820, arc: 0, hit: 0.46, e: (u) => u * u},                       // lands on the mess
  {t: 10.28, d: 0.44, at: pt(306, 254), w: 176, arc: 260, hit: 0.26},                                      // shrinks into the app
  {t: OPENWS, d: 0.34, at: pt(318, WS(0) + 40), w: 176, arc: 130, hit: 0.34},                              // opens the client's workspace
  {t: 12.38, d: 0.36, at: pt(76, 262), w: 214, arc: 150, hit: 0.24},                                        // 'your team' sends the design
  {t: 13.36, d: 0.4, at: pt(338, 552), w: 214, arc: 170, hit: 0.24},
  {t: TAPFILE, d: 0.44, at: pt(FILE.x + 74, FILE.y + 66), w: 200, arc: 330, hit: 0.34},                    // opens the file
  {t: 17.28, d: 0.42, at: pt(330, 336), w: 196, arc: 190, hit: 0.24},                                      // sits on it
  {t: 20.22, d: 0.44, at: pt(201, 46), w: 54, arc: 210, hit: 0.1},                                         // dives into the camera island
  {t: 20.62, d: 0.3, at: (t, g) => { const {q} = mailRect(t), [a, b] = project(g, q.x + q.w - 62, q.y + 14); return [a, b]; }, w: 176, arc: 0, hit: 0.16},   // rides the notification out
  {t: TAPMAIL, d: 0.24, at: (t, g) => { const {q, v} = mailRect(t), [a, b] = project(g, q.x + q.w - 62 + 8 * v, q.y + lerp(20, 88, v)); return [a, b]; }, w: 170, arc: 100, hit: 0.3},   // taps it
  {t: HOLD, d: 0.46, at: pt(300, 306), w: 184, arc: 260, hit: 0.3},                                        // presses and holds the message
  {t: PICK, d: 0.28, at: pt(250, 506), w: 168, arc: 120, hit: 0.32},                                       // 'Turn into a task'
  {t: 24.46, d: 0.3, at: (t, g) => { const {q} = cardRect(t), [a, b] = project(g, q.x + q.w - 58, q.y + 8); return [a, b]; }, w: 172, arc: 110, hit: 0.18},   // rides the card
  {t: 25.42, d: 0.26, at: pt(70, 240), w: 160, arc: 90, hit: 0.2},                                         // makes room for Lucas
  {t: DUE, d: 0.4, at: pt(330, 316), w: 172, arc: 240, hit: 0.32},                                         // stamps the day
  {t: 28.3, d: 0.4, at: (t, g) => { const p = spring(t, 28.3, 260, 22), [a, b] = project(g, 326, 306 + (1 - p) * 60); return [a, b]; }, w: 196, arc: 230, hit: 0.2},
  {t: TAPJOIN, d: 0.34, at: pt(JOIN.x + 92, JOIN.y + 16), w: 186, arc: 150, hit: 0.36},                    // joins the meeting
  {t: 30.36, d: 0.4, at: pt(201, 448), w: 150, arc: 170, hit: 0.22},                                       // in the middle of the call
  {t: 31.86, d: 0.46, at: pt(201, 634), w: 236, arc: 240, hit: 0.22},
  {t: 33.74, d: 0.24, at: px(540, 1668), w: 236, arc: 90, hit: 0.24},                                      // a seat pushes in under its feet
  {t: SLAM, d: 0.56, at: px(540, 1590), w: 600, arc: 700, hit: 0.46},                                      // throws the seats out
  {t: 36.9, d: 0.46, at: pt(208, 172), w: 160, arc: 180, hit: 0.24},
  {t: ONE, d: 0.2, at: pt(208, 172), w: 160, arc: 40, hit: 0.22}, {t: 38.34, d: 0.24, at: pt(208, 172), w: 160, arc: 70, hit: 0.3},
  {t: HIT2, d: 0.5, at: px(540, 1420), w: 640, arc: 520, hit: 0.44},                                       // brings the violet
  {t: 41.3, d: 0.44, at: pt(322, 338), w: 200, arc: 240, hit: 0.24},
  {t: LOCK, d: 0.44, at: pt(201, 330), w: 236, arc: 260, hit: 0.4},                                        // closes the lock
  {t: 44.52, d: 0.42, at: pt(330, 146), w: 168, arc: 120, hit: 0.24},
  {t: WHO, d: 0.26, at: pt(330, 160), w: 168, arc: 90, hit: 0.34},                                         // invites the client
  {t: WHAT, d: 0.34, at: pt(352, ACC(0) + 40), w: 160, arc: 130, hit: 0.3},                                // opens the role
  {t: VIEWER, d: 0.3, at: pt(338, ACC(0) + 176), w: 160, arc: 120, hit: 0.32},                             // picks 'Viewer'
  {t: WHEN, d: 0.46, at: pt(366, 516), w: 164, arc: 260, hit: 0.34},                                       // sets the end date
  {t: 48.12, d: 0.28, at: pt(306, 516), w: 158, arc: 70, hit: 0.22},
  {t: NEXT, d: 0.5, at: pt(330, WS(0) + 14), w: 178, arc: 240, hit: 0.24},                                 // starts the next project
  {t: LOGO + 0.36, d: 0.5, at: px(MARK.x, MARK.y), w: MARK.w, arc: 120, hit: 0.2},                         // becomes the logo
];
const DONE = LOGO + 0.36;
const LOOK: [number, number, number][] = [[0, 0, 0.6], [8.9, 0, -0.9], [10.3, -0.6, 0.9], [11.8, -0.4, 0.6], [12.6, 0.2, -1], [13.4, -1, -0.8], [14.6, -0.9, -0.5], [15.4, -0.6, 0.6], [16.6, 0, -0.4], [17.5, -0.8, 0.9], [20.0, -0.6, -1], [20.6, -1, 0.3], [21.9, -0.9, 0.2], [23.2, -0.8, 0.6], [24.2, -0.2, 0.9], [25.4, 1, 0.3], [26.6, 0.3, 0.9], [27.4, -0.4, 0.8], [28.4, -0.9, 0.7], [29.7, 0, 0.6], [30.4, -0.8, -0.7], [30.8, 0.8, -0.6], [31.2, 0, 0.6], [32.2, 0, -0.9], [33.4, -1, 0], [33.9, 1, 0], [34.7, 0, 1], [36.4, -0.3, 0.8], [37.2, -0.6, 0.9], [40.4, 0, -0.9], [41.4, -0.8, 0.7], [42.8, 0, 0.9], [44.5, -0.7, 0.6], [45.1, -0.8, 0.8], [46.5, -0.6, -0.5], [47.7, -0.8, 0.7], [48.3, -0.4, 0.9], [49.6, -0.5, -0.6], [50.7, -0.8, 0.5], [51.4, 0, 0]];
const Actor: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  if (t < DROP - 0.36 || t > DONE + 0.62) return null;
  let i = 0; while (i < STEPS.length - 1 && t >= STEPS[i + 1].t - STEPS[i + 1].d) i++;
  const h = STEPS[i], p = STEPS[Math.max(0, i - 1)], n = STEPS[i + 1], u = h.d ? clamp((t - h.t + h.d) / h.d) : 1, e = h.e ? h.e(u) : E.inOutQuad(u);
  const [ax, ay] = p.at(t, g), [bx, by] = h.at(t, g), x = lerp(ax, bx, e), y = lerp(ay, by, h.e ? e : u) - h.arc * 4 * u * (1 - u), w = lerp(p.w, h.w, E.inOutCubic(u));
  const crouch = (o: number) => 0.2 * Math.sin(Math.PI * inv(o - 0.15, o + 0.05, t)), air = 4 * u * (1 - u);
  let sq = ring(t, h.t, h.hit ?? 0.2, 22, 8.5) + (n ? crouch(n.t - n.d) : 0) + (i > 1 ? crouch(h.t - h.d) : 0);
  if (t > HOLD && t < PICK - 0.28) sq += 0.17 * inv(HOLD, HOLD + 0.1, t) * (1 - inv(PICK - 0.4, PICK - 0.28, t));                 // the long press
  if (u > 0 && u < 1) sq -= Math.min(0.17, Math.abs(by - ay - h.arc * 4 * (1 - 2 * u)) / h.d / 11000) * inv(0, 0.05, t - h.t + h.d);
  const hidden = t > 20.18 && t < 20.44 ? 0 : 1, violet = (t >= DROP && t < 10.3) || (t >= HIT2 && t < LIGHT2 + 0.2), outline = t < 10.4 ? 1 - inv(10.06, 10.24, t) : violet ? 1 - inv(41.1, 41.3, t) : 0;
  const lx = track(t, LOOK.map((k) => [k[0], k[1]]), 260, 26), ly = track(t, LOOK.map((k) => [k[0], k[2]]), 260, 26), fl = inv(DONE + 0.06, DONE + 0.34, t);
  return <Mascot x={x} y={y} w={w} sq={sq} rot={clamp((bx - ax) / h.d / 150, -17, 17) * Math.sin(Math.PI * u)} look={[lx * (1 - fl), ly * (1 - fl)]} blink={blinkAt(t, [9.6, 10.9, 13.1, 14.3, 15.2, 18.4, 19.4, 21.0, 22.2, 26.1, 27.2, 29.1, 30.9, 32.6, 34.1, 36.2, 39.3, 40.8, 41.8, 43.4, 45.4, 48.7, 49.7])} outline={outline} flat={fl} shadow={t > 50.8 ? 0 : 0.75 * (1 - air) * (u < 1 && air > 0.98 ? 0 : 1)} opacity={hidden * (1 - inv(DONE + 0.48, DONE + 0.6, t))} />;
};

// ---------- the light behind everything. It changes only when something hits.
const COLD = 'radial-gradient(120% 60% at 50% 38%,#FFFFFF 0%,#F0F0F5 48%,#D3D3E0 100%)', LIGHT = 'radial-gradient(120% 60% at 50% 38%,#FFFFFF 0%,#EFEDFF 46%,#D6D0FF 100%)', FIELD = 'radial-gradient(120% 62% at 50% 40%,#766FFF 0%,#5950FF 48%,#4239D6 100%)';
const Light: React.FC<{t: number; g: Rig}> = ({t, g}) => {
  const at = (a: number, x: number, y: number, bg: string, d = 0.6): React.ReactNode => { if (t < a) return null; const u = E.outExpo(inv(a, a + d, t)); return <div style={{position: 'absolute', inset: 0, background: bg, clipPath: u < 1 ? `circle(${u * 2200}px at ${x}px ${y}px)` : undefined}} />; };
  const [wx, wy] = project(g, 201, WS(0) + 31), [kx, ky] = project(g, 201, 500);
  return <><div style={{position: 'absolute', inset: 0, background: COLD}} />{t < 12.5 && at(DROP, 540, 1420, FIELD, 0.5)}{at(OPENWS + 0.13, wx, wy, LIGHT, 0.7)}{t < 44.9 && at(HIT2, 540, 1420, FIELD, 0.5)}{at(LIGHT2 + 0.1, kx, ky, LIGHT, 0.7)}</>;
};

const Finish: React.FC<{t: number}> = ({t}) => {
  if (t < DONE) return null;
  const wipe = tw(t, DONE + 0.03, DONE + 0.46, E.outQuart), b = spring(t, 52.1, 170, 20), full = wipe >= 1, w = 202 * LG.k, m = 50 * LG.k;
  return <><div style={{position: 'absolute', left: LG.x - LG.k, top: LG.y - LG.k, width: 204 * LG.k, height: 42 * LG.k, clipPath: full ? undefined : `inset(0 ${(1 - wipe) * 75}% 0 ${(m / w) * 100}%)`}}><Img src={staticFile('brand/logo.svg')} style={{position: 'absolute', left: full ? 0 : -(1 - wipe) * 170, top: 0, width: 204 * LG.k, height: 42 * LG.k}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 672, display: 'flex', justifyContent: 'center', gap: 28, opacity: clamp(b * 1.5), transform: `translateY(${(1 - b) * 50}px)`}}><Img src={staticFile('brand/app-store.svg')} style={{height: 92}} /><Img src={staticFile('brand/google-play.png')} style={{height: 92}} /></div></>;
};

export const VFilm: React.FC<{t: number}> = ({t}) => {
  const g = rig(t);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, overflow: 'hidden', background: '#fff', fontFamily: FONT, WebkitFontSmoothing: 'antialiased'}}>
      <Light t={t} g={g} />
      <Phone g={g}><Screen t={t} /></Phone>
      <Lift t={t} g={g} /><DateFly t={t} g={g} /><Owner t={t} g={g} /><Faces t={t} g={g} /><MailDrop t={t} g={g} /><Lock t={t} g={g} />
      <Bill t={t} g={g} /><Pieces t={t} g={g} /><Crowd t={t} />
      <Words t={t} />
      <Actor t={t} g={g} />
      <Finish t={t} />
    </div>
  );
};
