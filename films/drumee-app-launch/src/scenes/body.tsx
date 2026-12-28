import React from 'react';
import {MessageCircle} from 'lucide-react';
import {clamp, E, inv, lerp, mix, spring, track, tw} from '../lib/motion';
import {INK, Line, say, VIO} from '../lib/type';
import {H, W} from '../lib/cues';
import {Phone, project, Rig, rigCss, Sharp} from '../ui/phone';
import {C, Face, pill, PH, PW, TabBar} from '../ui/kit';
import {BoardBar, CalendarCard, CALX, CARD, ChatIntro, ChatMeet, ChatTask, Column, FILE, Files, Inbox, JOIN, MailRow, MAILROW, Meeting, PageArt, PEOPLE, Person, REQ, Share, TaskCard, TILE} from '../ui/screens';
import {VIOLET} from './reveal';

// ---------- one phone, three stretches of the film
export const rigA = (t: number): Rig => ({
  x: track(t, [[0, 960], [15.8, 1380], [16.95, 1716], [20.15, 1372], [22.45, 520], [24.36, -900]], 70, 16),
  y: track(t, [[0, 604], [15.8, 540], [20.15, 640], [22.45, 768]], 70, 16),
  s: track(t, [[0, 0.98], [15.8, 1.2], [16.95, 1.04], [20.15, 1.32], [22.45, 2]], 70, 16),
  ry: track(t, [[0, 0], [15.8, -9], [16.95, -20], [20.15, 0]], 60, 15),
  rx: track(t, [[0, 0], [20.15, 50], [22.45, 0]], 60, 15),
  rz: track(t, [[0, 0], [20.15, -34], [22.45, 0]], 60, 15),
  blur: track(t, [[0, 0], [17.0, 3.2], [19.95, 0]], 90, 20),
});
export const rigB = (t: number): Rig => ({
  x: track(t, [[0, 2700], [27.86, 1400]], 80, 17),
  y: track(t, [[0, 640], [29.66, 552], [31.1, 1750]], 70, 16),
  s: track(t, [[0, 1.86], [29.66, 1.08]], 70, 17),
  rz: track(t, [[0, 0], [31.1, 9]], 60, 15),
});
const FY = (p: number, s = 1.75) => 540 - (p - PH / 2) * s;
export const rigC = (t: number): Rig => ({
  x: track(t, [[0, 1410], [49.0, 960]], 90, 18),
  y: track(t, [[0, FY(560)], [45.5, FY(262)], [46.86, FY(748)], [49.0, 560]], 80, 18),
  s: track(t, [[0, 1.75], [49.0, 0.02]], 95, 20),
  rz: track(t, [[0, 0], [49.0, -16]], 60, 16),
});
const slide = (t: number, a: number) => tw(t, a, a + 0.5, E.outQuint);
const Slot: React.FC<{x: number; children: React.ReactNode}> = ({x, children}) => (Math.abs(x) >= PW ? null : <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${x}px)`}}>{children}</div>);
const T_FILES = 15.9, T_MAIL = 20.2, T_CHAT = 22.5;

export const PhoneA: React.FC<{t: number}> = ({t}) => {
  if (t < 12.44 || t > 25.2) return null;
  const g = rigA(t), open = tw(t, 12.44, 12.8, E.outQuint), f = slide(t, T_FILES), m = slide(t, T_MAIL), c = slide(t, T_CHAT);
  const lifted = t > 16.72 && t < 20.3 ? 1 : 0;
  return (
    <Phone g={g} under={<div style={{position: 'absolute', inset: 0, background: VIOLET}} />} bg="#5950FF" over={t > T_MAIL && t < 22.9 ? <Rows t={t} /> : null}>
      <div style={{position: 'absolute', inset: 0, opacity: open, transform: `scale(${lerp(0.82, 1, open)})`, transformOrigin: `${PW / 2}px ${PH / 2}px`, width: PW, height: PH, borderRadius: 56, overflow: 'hidden'}}>
        {t < T_MAIL + 0.6 && <><Slot x={PW * f * (t >= T_FILES ? 1 : 0)}><ChatIntro t={t} mine={13.88} theirs={14.02} third={14.86} /></Slot>
          <Slot x={-PW * (1 - f)}>{t >= T_FILES && <Files t={t} tap={16.52} gone={lifted} count={t < 18.8 ? 3 : 3} />}</Slot>
          <TabBar t={t} keys={[[0, 1], [T_FILES, 0]]} born={[14.36, 14.44, 14.52, 14.6, 14.68]} /></>}
        {t >= T_MAIL && t < T_CHAT + 0.6 && <Slot x={PW * (1 - m)}><Inbox hide={[0, 1, 2]} /></Slot>}
        {t >= T_CHAT && <Slot x={PW * (1 - c)}><ChatTask t={t} hold={23.36} pick={24.02} gone={t > 24.12 ? 1 : 0} /></Slot>}
      </div>
    </Phone>
  );
};
// new mail falls into its place in the list
const Rows: React.FC<{t: number}> = ({t}) => (
  <>{[2, 1, 0].map((i) => {
    const a = 20.62 + i * 0.17, p = spring(t, a, 110, 16.5), c = slide(t, T_CHAT); if (t < a) return null;
    const lift = track(t, [[0, 46], [21.9, 0]], 90, 20);
    return <div key={i} style={{position: 'absolute', left: 0, top: MAILROW(i), width: PW, height: 92, transform: `translate3d(${(1 - p) * 760 - PW * c}px,${(1 - p) * -300}px,${lerp(520, lift, p)}px)`, borderRadius: 14 * inv(2, 30, lerp(520, lift, p)), overflow: 'hidden', boxShadow: `0 ${lift * 0.7}px ${lift * 1.5}px rgba(44,34,130,${0.22 * inv(0, 30, lift)})`, opacity: 1 - inv(0.2, 0.6, c)}}><MailRow i={i} hot={i === 0 ? 0.7 : 0} /></div>;
  })}</>
);

// ---------- a file and its conversation, out of the phone
export const FileCard: React.FC<{t: number}> = ({t}) => {
  if (t < 16.72 || t > 20.32) return null;
  const g = rigA(t), [ax, ay, k] = project(g, FILE.x + FILE.w / 2, FILE.y + FILE.h / 2), back = tw(t, 19.92, 20.3, E.inOutCubic), p = spring(t, 16.72, 95, 15.5) * (1 - back);
  const w = lerp(FILE.w * g.s * k, 560, p), h = lerp(FILE.h * g.s * k, 690, p), x = lerp(ax, 400, p), y = lerp(ay, 676, p), art = w * 0.955;
  const B: [number, 'brenda' | 'lucas' | 'julie', string, string, number][] = [[17.5, 'brenda', 'Brenda Lucy', 'Can we make the logo bigger?', 682], [18.06, 'lucas', 'Lucas Zoe', 'Sure, new version by noon', 622], [18.7, 'julie', 'Julie Tran', 'Done, have a look now', 562]];
  return (
    <>
      {B.map(([a, f, n, s, bw], i) => {
        const q = spring(t, a, 190, 19) * (1 - tw(t, 19.8 + (2 - i) * 0.05, 20.05 + (2 - i) * 0.05, E.inOutCubic)); if (q < 0.01) return null;
        const by = 424 + i * 200;
        return (
          <React.Fragment key={n}>
            <div style={{position: 'absolute', left: 680, top: by + 40, width: 74 * q, height: 5, borderRadius: 3, background: VIO}} />
            <div style={{position: 'absolute', left: lerp(560, 752, q), top: by - 40, width: bw, height: 160, transform: `scale(${lerp(0.4, 1, q)})`, transformOrigin: '0% 50%', borderRadius: 34, background: '#fff', boxShadow: '0 24px 54px rgba(44,34,130,.17), 0 5px 12px rgba(44,34,130,.07)'}}>
              <Face n={f} x={72} y={80} d={84} />
              <div style={{position: 'absolute', left: 134, top: 34, fontSize: 28, fontWeight: 560, color: '#6B6890', letterSpacing: '-0.02em', lineHeight: 1.1}}>{n}</div>
              <div style={{position: 'absolute', left: 134, top: 76, fontSize: 37, fontWeight: 560, color: INK, letterSpacing: '-0.03em', lineHeight: 1.1, whiteSpace: 'nowrap'}}>{s}</div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: lerp(10 * g.s, 38, p), background: '#fff', overflow: 'hidden', boxShadow: `0 ${50 * p}px ${100 * p}px rgba(44,34,130,.24), 0 ${10 * p}px ${20 * p}px rgba(44,34,130,.10)`}}>
        <div style={{position: 'absolute', left: (w - art) / 2, top: (w - art) / 2}}><PageArt w={art} h={art} /></div>
        <div style={{position: 'absolute', left: w * 0.06, top: w * 1.02, width: w, height: w * 0.2, opacity: inv(0.5, 0.9, p)}}>
          <div style={{fontSize: w * 0.068, fontWeight: 620, letterSpacing: '-0.03em', color: INK, whiteSpace: 'nowrap'}}>Homepage design</div>
          <div style={{position: 'absolute', right: w * 0.12, top: w * 0.008, display: 'flex', alignItems: 'center', gap: w * 0.012, height: w * 0.084, padding: `0 ${w * 0.028}px`, borderRadius: w * 0.05, background: '#EDEAFF', color: C.ind, fontSize: w * 0.052, fontWeight: 620}}><MessageCircle size={w * 0.05} strokeWidth={2.4} />{t < 17.5 ? 0 : t < 18.06 ? 1 : t < 18.7 ? 2 : 3}</div>
        </div>
      </div>
    </>
  );
};

// ---------- a message becomes a task, the task gets a person and a date
const NEW = {n: 'Finalize homepage copy', p: 'High' as const, d: 'Jan 13', who: 'lucas' as const};
const cam = (t: number) => { const u = track(t, [[0, 0], [25.34, 1]], 62, 15.8); return {k: lerp(1.42, 2.72, u), x: lerp(94, 500, u), y: lerp(196, 190, u)}; };
export const Board: React.FC<{t: number}> = ({t}) => {
  if (t < 24.02 || t > 27.7) return null;
  const q = cam(t), enter = (1 - spring(t, 24.56, 105, 19)) * 2100, leave = tw(t, 26.84, 27.3, E.inCubic) * -4300;
  const bx = q.x + enter + leave, land = 25.08, sh = 143 * spring(t, land - 0.16, 260, 24), hSlot = [bx + 10 * q.k, q.y + 98 * q.k, q.k] as const;
  // the message, changing into the card
  const g = rigA(t), [mx, my] = project(rigA(24.1), REQ.x + REQ.w / 2, REQ.y + REQ.h / 2), pop = spring(t, 24.12, 260, 19), fly = tw(t, 24.62, land, E.inOutCubic);
  const ck = lerp(lerp(1.7, 2.15, pop), hSlot[2], fly), cx = lerp(mx - (CARD.w / 2) * lerp(1.7, 2.15, pop), hSlot[0], fly), cy = lerp(my - (CARD.h / 2) * lerp(1.7, 2.15, pop), hSlot[1], fly) - 150 * Math.sin(Math.PI * fly);
  const who = spring(t, 25.5, 300, 17) * (1 - tw(t, 26.3, 26.5)), due = spring(t, 26.56, 300, 17), air = fly > 0 && fly < 1 ? Math.sin(Math.PI * fly) : 0;
  const dl = tw(t, 26.92, 27.32, E.inOutCubic), date0 = [cx + 84 * ck, cy + 43 * ck], [cX, cY, cK] = calRig(27.32), date1 = [cX + (CALX(2) + 6) * cK, cY + 128 * cK];
  void g;
  return (
    <>
      <Sharp x={bx} y={q.y} k={q.k} w={1220} h={700}>
        <BoardBar w={1220} />
        {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: i * 308, top: 48}}><Column i={i} h={600} shift={i === 0 ? sh : 0} count={i === 0 ? (t > land ? 3 : 2) : undefined} /></div>)}
      </Sharp>
      <Sharp x={cx} y={cy} k={ck} w={CARD.w} h={CARD.h} rot={-7 * air} o={clamp((t - 24.1) / 0.05)} style={{borderRadius: 14, boxShadow: `0 ${lerp(3, 22, 1 - inv(0.8, 1, fly))}px ${lerp(8, 44, 1 - inv(0.8, 1, fly))}px rgba(44,34,130,.2)`}}>
        <TaskCard q={NEW} face={0} date={0} />
        <div style={{position: 'absolute', left: 246, top: 103, transform: `scale(${1 + 0.95 * who})`, transformOrigin: '0 0'}}><Face n="lucas" x={0} y={0} d={30} ring={who > 0.02 ? mix('#FFFFFF', '#5950FF', who) : undefined} /></div>
      </Sharp>
      {t > 24.1 && t < 27.33 && <Sharp x={lerp(date0[0], date1[0], dl)} y={lerp(date0[1], date1[1], dl) - 160 * Math.sin(Math.PI * dl)} k={lerp(ck, cK * 0.9, dl) * (1 + 0.42 * due * (1 - dl))} rot={10 * Math.sin(Math.PI * dl)} o={clamp((t - 24.16) / 0.05)}>{pill('Jan 13', mix('#F3F4F6', '#5950FF', due), mix('#3F3D56', '#FFFFFF', due))}</Sharp>}
    </>
  );
};
const calRig = (t: number): [number, number, number] => { const k = 1.98, e = (1 - spring(t, 26.84, 82, 17.5)) * 2000, o = tw(t, 27.82, 28.3, E.inCubic) * -2200; return [960 - 352 * k + e + o, 262, k]; };
export const CalendarScene: React.FC<{t: number}> = ({t}) => {
  if (t < 26.84 || t > 28.32) return null;
  const [x, y, k] = calRig(t);
  return <Sharp x={x} y={y} k={k} w={704} h={392} style={{borderRadius: 22, boxShadow: '0 30px 70px rgba(44,34,130,.18)'}}><CalendarCard t={t} land={27.32} /></Sharp>;
};

// ---------- the meeting opens from the button in the chat
export const JOINAT = 29.62, SPREAD = 31.12;
export const PhoneB: React.FC<{t: number}> = ({t}) => {
  if (t < 27.86 || t > 32.2) return null;
  const g = rigB(t), u = tw(t, JOINAT + 0.05, JOINAT + 0.5, E.outQuart), bx = JOIN.x + JOIN.w / 2, by = JOIN.y + JOIN.h / 2;
  const x = lerp(JOIN.x, 0, u), y = lerp(JOIN.y, 0, u), w = lerp(JOIN.w, PW, u), h = lerp(JOIN.h, PH, u);
  return (
    <Phone g={g}>
      <ChatMeet t={t} born={28.42} tap={JOINAT} />
      {t > JOINAT + 0.05 && <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, clipPath: `inset(${y}px ${PW - x - w}px ${PH - y - h}px ${x}px round ${lerp(10, 56, u)}px)`}}><Meeting t={t} born={JOINAT + 0.1} hide={t > SPREAD} /><div style={{position: 'absolute', inset: 0, background: C.ind, opacity: 1 - inv(0.45, 0.95, u)}} /></div>}
      {void bx}{void by}
    </Phone>
  );
};
// four people leave the call, stand in a row, then become seats
export const ROW = {y: 912, k: 0.6};
export const People: React.FC<{t: number}> = ({t}) => {
  if (t < SPREAD || t > 40.8) return null;
  const n = 12 + spring(t, 37.3, 150, 19) + spring(t, 37.56, 150, 19) + spring(t, 37.82, 150, 19), pitch = track(t, [[0, 104], [35.5, 128], [37.3, 119]], 110, 19), sz = track(t, [[0, 88], [35.5, 106], [37.3, 100]], 110, 19), ry = track(t, [[0, 924], [35.4, 800]], 110, 19);
  const seat = (i: number): [number, number] => [960 + (i - (n - 1) / 2) * pitch, ry];
  const viol = clamp((t - 35.2) / 0.25), exitU = E.inCubic(inv(39.9, 40.3, t));
  const tiles = [];
  for (let i = 0; i < 15; i++) {
    const k = i - 4, photo = k >= 0 && k < 4, born = i < 12 ? 32.72 + Math.abs(i - 5.5) * 0.035 : 37.3 + (i - 12) * 0.26;
    const [sx, sy] = seat(i); let x = sx, y = sy, w = sz, h = sz, r = sz * 0.25, s = photo ? 1 : spring(t, born, 280, 17), lab = 0, o = 1;
    if (i >= 12) { const p = spring(t, born, 170, 17); x = lerp(sx + 420, sx, p); y -= 90 * Math.sin(Math.PI * clamp(p)); s = clamp(p * 1.6); }
    if (photo) {
      const q = TILE(k), g = rigB(SPREAD), [px, py] = project(g, q.x + q.w / 2, q.y + q.h / 2), a = spring(t, SPREAD + k * 0.05, 92, 15.5), b = tw(t, 32.42 + k * 0.03, 32.94 + k * 0.03, E.inOutCubic);
      const X = lerp(px, 294 + k * 444, a), Y = lerp(py, 540, a), ww = lerp(q.w * g.s, 412, a), hh = lerp(q.h * g.s, 580, a);
      x = lerp(X, sx, b); y = lerp(Y, sy, b) - 60 * Math.sin(Math.PI * b); w = lerp(ww, sz, b); h = lerp(hh, sz, b); r = lerp(34, sz * 0.25, b); lab = 1 - inv(0, 0.35, b);
    }
    if (s <= 0.01) continue;
    y += 420 * exitU; o = 1 - exitU;
    const hop = t > 35.17 ? 46 * Math.sin(Math.PI * inv(35.24 + Math.abs(i - 5.5) * 0.03, 35.6 + Math.abs(i - 5.5) * 0.03, t)) : 0;
    tiles.push(
      <div key={i} style={{position: 'absolute', left: x - w / 2, top: y - h / 2 - hop, width: w, height: h, transform: `scale(${s})`, opacity: o, borderRadius: r, boxShadow: `0 ${w * 0.06}px ${w * 0.15}px rgba(44,34,130,.18)`}}>
        {photo ? <Person n={PEOPLE[k][0]} name={PEOPLE[k][1]} w={w} h={h} r={r} label={lab} /> : <div style={{position: 'absolute', inset: 0, borderRadius: r, background: i >= 12 ? VIO : mix('#FFFFFF', '#5950FF', viol), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><PersonGlyph s={w * 0.56} c={i >= 12 ? '#fff' : mix('#433CC5', '#FFFFFF', viol)} /></div>}
      </div>
    );
  }
  return <>{tiles}</>;
};
const PersonGlyph: React.FC<{s: number; c: string}> = ({s, c}) => <svg width={s} height={s} viewBox="0 0 24 24"><circle cx={12} cy={7.6} r={4.7} fill={c} /><path d="M2.8 21.6c.4-5 4.200-7.600 9.200-7.600s8.800 2.600 9.200 7.600c0 .5-.4.9-.9.9H3.700c-.5 0-.9-.4-.9-.9z" fill={c} /></svg>;

// ---------- the sixty seats come back, and one landing folds them into one price
export const SLAM = 35.17;
export const Price: React.FC<{t: number}> = ({t}) => {
  if (t < 32.7 || t > 40.6) return null;
  const rows = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) {
    const a = 33.28 + (4 - r) * 0.055 + Math.abs(c - 5.5) * 0.008, p = spring(t, a, 260, 20); if (p < 0.01) continue;
    const u = E.inCubic(inv(SLAM, SLAM + 0.05 + (r + 1) * 0.026, t)), y0 = 814 - (4 - r) * 104; if (u >= 1) continue;
    rows.push(<div key={`${r}-${c}`} style={{position: 'absolute', left: 960 + (c - 5.5) * 104 - 44, top: lerp(y0, 924, u) - 44, width: 88, height: 88, borderRadius: 22, background: '#17142F', color: '#fff', fontSize: 48, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${(1 - p) * 60}px) scale(${lerp(0.4, 1, p)}, ${lerp(0.4, 1, p) * (1 - 0.3 * u)})`, opacity: clamp(p * 3)}}>$</div>);
  }
  const outU = 39.92;
  return (
    <>
      {rows}
      <Line t={t} words={say('Those 60 seats', [32.98, 33.4, 33.72])} size={170} x={W / 2} y={190} dry="#17142F" wet="#17142F" weight={640} out={SLAM - 0.04} od={0.15} outDir={[0, 1.2]} />
      <Line t={t} words={say('1 price', [35.3, 35.5], 0, {'1': VIO, price: VIO})} size={350} x={W / 2} y={352} weight={660} out={outU} />
      <Line t={t} words={say('for your whole team', [35.8, 35.98, 36.22, 36.42])} size={124} x={W / 2} y={594} out={36.8} od={0.2} outDir={[0, 0.6]} />
      <Line t={t} words={say('Hire more people', [37.04, 37.26, 37.66])} size={124} x={W / 2} y={594} out={37.94} od={0.18} outDir={[0, 0.6]} />
      <Line t={t} words={say('and it stays the same', [38.12, 38.26, 38.42, 38.6, 38.78])} size={124} x={W / 2} y={594} out={outU} />
      {t > 37.2 && t < 40.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 926, textAlign: 'center', fontSize: 38, fontWeight: 500, color: '#6B6890', letterSpacing: '-0.02em', opacity: inv(37.2, 37.5, t) * (1 - inv(39.8, 40, t))}}>Up to your plan's member limit</div>}
    </>
  );
};

// ---------- your client's data
export const PhoneC: React.FC<{t: number}> = ({t}) => {
  if (t < 43.6 || t > 49.9) return null;
  return <Phone g={rigC(t)}><Share t={t} email={43.6} restrict={44.92} dl={45.98} chat={46.32} exp={47.62} scroll={56 * spring(t, 47.66, 200, 24)} /></Phone>;
};
export {H, rigCss, Line, INK};
