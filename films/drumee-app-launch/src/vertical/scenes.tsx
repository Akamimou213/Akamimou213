import React from 'react';
import {Check, Video} from 'lucide-react';
import {Img, staticFile} from 'remotion';
import {FONT} from '../Fonts';
import {Mascot} from '../lib/mascot';
import {INK, VIO} from '../lib/type';
import {C, Glyph, PH, PW, TabBar} from '../ui/kit';
import {Phone, Rig} from '../ui/phone';
import {ChatIntro, ChatTask, Files, Inbox, MailRow, MAILROW, Meeting, Share} from '../ui/screens';
import {BoardPhone, CalendarPhone, FileThread, HomeApps, Members, TeamPlain} from './screens';

export const VW = 1080, VH = 1920;
const LIGHT = 'radial-gradient(120% 60% at 50% 38%, #FFFFFF 0%, #F1EFFF 46%, #DAD5FF 100%)', COLD = 'radial-gradient(120% 60% at 50% 38%, #FFFFFF 0%, #F0F0F5 48%, #D5D5E2 100%)', FIELD = 'radial-gradient(120% 62% at 50% 40%, #766FFF 0%, #5950FF 48%, #4239D6 100%)';

const Frame: React.FC<{bg?: string; line: string; size: number; dark?: boolean; children: React.ReactNode; accent?: string; y?: number}> = ({bg = LIGHT, line, size, dark, children, accent, y = 280}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, overflow: 'hidden', background: bg, fontFamily: FONT}}>
    {children}
    <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: 'translateY(-50%)', textAlign: 'center', whiteSpace: 'nowrap', fontSize: size, fontWeight: 660, letterSpacing: '-0.05em', lineHeight: 1, color: dark ? '#fff' : INK}}>
      {line.split(' ').map((w, i, a) => <span key={i} style={{color: accent && accent.split(' ').includes(w) ? (dark ? '#D5D1FF' : VIO) : undefined}}>{w}{i < a.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>
);
const TOP = 408;                                                             // below the buttons that Reels and TikTok draw
const P: Rig = {x: 540, y: TOP + PH * 1.1 + 31, s: 2.2};                       // the usual shot: the phone fills the width
const at = (g: Rig, px: number, py: number): [number, number] => [g.x + (px - PW / 2) * g.s, g.y + (py - PH / 2) * g.s];

// One seat to pay for: a heavy block, always outside the phone.
const Seat: React.FC<{x: number; y: number; s: number; r?: number; blur?: number}> = ({x, y, s, r = 0, blur}) => (
  <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(${r}deg)`, filter: blur ? `blur(${blur}px)` : undefined}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: s * 0.2, background: '#0A0818', transform: `translateY(${s * 0.09}px)`, boxShadow: `0 ${s * 0.16}px ${s * 0.3}px rgba(14,10,46,.42)`}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: s * 0.2, background: 'linear-gradient(160deg,#322D5E 0%,#1B1738 42%,#141029 100%)', boxShadow: `inset 0 ${s * 0.012}px 0 rgba(255,255,255,.28)`, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: s * 0.02}}>
      <span style={{fontSize: s * 0.46, fontWeight: 660, lineHeight: 1, letterSpacing: '-0.04em'}}>$</span><span style={{fontSize: s * 0.2, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.03em', color: '#CBC7F2'}}>1 seat</span>
    </div>
  </div>
);
const H: Rig = {x: 540, y: TOP + PH * 0.8 + 22, s: 1.6};
const PILE: [number, number, number, number][] = [[150, 1040, 268, -9], [946, 1100, 276, 8], [104, 1316, 280, 7], [990, 1386, 284, -7], [176, 1560, 300, -5], [470, 1500, 290, 6], [752, 1530, 306, -8], [330, 1770, 330, 7], [648, 1786, 336, -4], [944, 1700, 322, 9], [40, 1800, 320, -12]];

const Card: React.FC<{y: number; left?: boolean; r: number; w: number; app: 'files' | 'chat' | 'mail' | 'task' | 'meet'; t: string; s: string}> = ({y, left, r, w, app, t, s}) => (
  <div style={{position: 'absolute', left: left ? 54 : 1026 - w, top: y - 92, width: w, height: 184, borderRadius: 44, background: '#fff', transform: `rotate(${r}deg)`, boxShadow: '0 30px 60px rgba(20,16,50,.24), 0 6px 14px rgba(20,16,50,.10)'}}>
    <div style={{position: 'absolute', left: 26, top: 26, width: 132, height: 132, borderRadius: 34, background: '#17142F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Glyph n={app} s={66} c="#fff" k="#17142F" /></div>
    <div style={{position: 'absolute', left: 190, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14, whiteSpace: 'nowrap', letterSpacing: '-0.03em', lineHeight: 1}}><span style={{fontSize: 48, fontWeight: 660, color: INK}}>{t}</span><span style={{fontSize: 35, fontWeight: 480, color: '#6B6890'}}>{s}</span></div>
  </div>
);
const M: React.FC<React.ComponentProps<typeof Mascot>> = (p) => <Mascot shadow={0.8} {...p} />;

export const SCENES: {n: string; t: string; vo: string; el: React.ReactNode}[] = [
  {n: 'Hook', t: '0 s', vo: 'Hire one person,', el: <Frame bg={COLD} line="Hire 1 person" size={148}><Phone g={P}><TeamPlain joined={1} /></Phone></Frame>},
  {n: 'Hook', t: '1 s', vo: 'and you pay for one more seat.', el: <Frame bg={COLD} line="+1 seat" size={210}><Phone g={H}><TeamPlain joined={1} /></Phone><Seat x={800} y={1420} s={430} r={8} /></Frame>},
  {n: 'Hook', t: '3 s', vo: 'Hire ten, and you pay for ten more.', el: <Frame bg={COLD} line="+10 seats" size={210}><Phone g={H}><TeamPlain joined={11} scroll={60} /></Phone>{PILE.map(([x, y, s, r], i) => <Seat key={i} x={x} y={y} s={s} r={r} />)}</Frame>},
  {n: 'Work problem', t: '5 s', vo: 'And your client work? It’s still scattered across different apps.', el: <Frame bg={COLD} line="Scattered client work" size={102}><Phone g={H}><HomeApps /></Phone>
    <Card y={690} left r={-4} w={700} app="files" t="Homepage design" s="The file, in one app" /><Card y={914} r={3} w={720} app="chat" t="Make the logo bigger" s="The feedback, in another" /><Card y={1138} left r={3} w={640} app="mail" t="Re: Homepage" s="The email, in your inbox" /><Card y={1362} r={-3} w={680} app="task" t="Finalize the copy" s="The task, on a list" /><Card y={1586} left r={-2} w={660} app="meet" t="Client check-in" s="The call, behind a link" /></Frame>},
  {n: 'Drumee arrives', t: '9 s', vo: 'Meet Drumee.', el: <Frame bg={FIELD} line="Meet Drumee" size={160} dark><Phone g={H}><div style={{position: 'absolute', inset: 0, background: FIELD}} /></Phone><Mascot x={540} y={1400} w={820} outline={1} sq={0.1} look={[0.1, 0.4]} /><Seat x={60} y={760} s={250} r={-28} blur={3} /><Seat x={1016} y={620} s={220} r={24} blur={3} /><Seat x={990} y={1590} s={300} r={-18} blur={5} /><Seat x={70} y={1660} s={320} r={20} blur={6} /></Frame>},
  {n: 'Position', t: '10 s', vo: 'The workspace for client work.', el: <Frame bg={FIELD} line="The workspace for client work" size={72} dark y={288}><Phone g={P}><Files t={9} /><TabBar t={9} keys={[[0, 0]]} /></Phone><M x={at(P, 226, 0)[0]} y={at(P, 0, 615)[1]} w={190} look={[-0.4, 0.9]} /></Frame>},
  {n: 'Team and clients', t: '12 s', vo: 'Your team and your clients, together in one place.', el: <Frame line="Together in one place" size={100}><Phone g={P}><ChatIntro t={9} mine={0} theirs={1} third={2} /><TabBar t={9} keys={[[0, 1]]} /></Phone><M x={at(P, 318, 0)[0]} y={at(P, 0, 560)[1]} w={240} look={[-0.7, -0.8]} /></Frame>},
  {n: 'File', t: '16 s', vo: 'Open a file, and the whole conversation is right there with it.', el: <Frame line="The whole conversation" size={96}><Phone g={P}><FileThread /></Phone><M x={at(P, 322, 0)[0]} y={at(P, 0, 338)[1]} w={200} look={[-0.6, 0.9]} /></Frame>},
  {n: 'Email', t: '20 s', vo: 'Your email comes in here too.', el: <Frame line="Your email, in here too" size={96}><Phone g={P}><Inbox /></Phone><div style={{position: 'absolute', left: at(P, 0, 0)[0] - 34, top: at(P, 0, MAILROW(0))[1] - 22, width: 402 * 2.36, height: 92 * 2.36, borderRadius: 34, overflow: 'hidden', boxShadow: '0 40px 80px rgba(44,34,130,.32)', transform: 'rotate(-2deg)'}}><div style={{zoom: 2, transform: 'scale(1.18)', transformOrigin: '0 0'} as React.CSSProperties}><MailRow i={0} hot={0.6} /></div></div><M x={at(P, 352, 0)[0]} y={at(P, 0, MAILROW(1))[1] - 4} w={176} look={[-0.9, -0.2]} /></Frame>},
  {n: 'Message to task', t: '23 s', vo: 'Any message becomes a task,', el: <Frame line="Any message becomes a task" size={74}><Phone g={P}><ChatTask t={1.6} hold={1} pick={1.62} gone={0} /></Phone><M x={at(P, 300, 0)[0]} y={at(P, 0, 484)[1]} w={210} sq={0.1} look={[-0.7, 0.8]} /></Frame>},
  {n: 'Task', t: '25 s', vo: 'so everyone knows who’s on it,', el: <Frame line="Who's on it" size={168}><Phone g={P}><BoardPhone pop /></Phone><M x={at(P, 250, 0)[0]} y={at(P, 0, 185)[1]} w={200} look={[0.2, 1]} /></Frame>},
  {n: 'Calendar', t: '26 s', vo: 'and when it’s due.', el: <Frame line="When it's due" size={152}><Phone g={P}><CalendarPhone /></Phone><M x={at(P, 330, 0)[0]} y={at(P, 0, 318)[1]} w={200} look={[-0.9, 0.1]} /></Frame>},
  {n: 'Meeting', t: '28 s', vo: 'And when you need to talk, start the meeting from the same chat.', el: <Frame line="Start the meeting" size={126}><Phone g={{...P, s: 2.02, y: TOP + PH * 1.01 + 29}}><Meeting t={9} born={0} /></Phone><M x={540} y={TOP + 29 + 445 * 2.02} w={150} look={[0, 0.8]} /></Frame>},
  {n: 'Price', t: '33 s', vo: 'Drumee doesn’t charge you per seat. It’s one price for your whole team.', el: <Frame line="1 price for your whole team" size={82} accent="1 price"><Phone g={P}><Members joined={0} /></Phone><M x={540} y={1610} w={520} sq={0.14} look={[0, 0.7]} /><Seat x={92} y={1380} s={270} r={-34} blur={2} /><Seat x={1000} y={1330} s={262} r={30} blur={2} /><Seat x={150} y={1740} s={300} r={18} blur={4} /><Seat x={950} y={1760} s={306} r={-20} blur={4} /></Frame>},
  {n: 'Price', t: '37 s', vo: 'Hire one person, or hire ten. The price stays the same.', el: <Frame line="Hire 10, same price" size={112} accent="same price"><Phone g={P}><Members joined={10} /></Phone><M x={at(P, 208, 0)[0]} y={at(P, 0, 189)[1]} w={176} look={[-0.7, 0.9]} /></Frame>},
  {n: 'Trust', t: '40 s', vo: 'Your clients trust you with their data. Here it’s encrypted,', el: <Frame bg={FIELD} line="Your clients' data, encrypted" size={76} dark y={288}><Phone g={P}><FileThread locked /></Phone><M x={846} y={at(P, 0, 341)[1]} w={210} outline={1} look={[-0.8, 0.8]} /></Frame>},
  {n: 'Trust', t: '44 s', vo: 'and you decide who gets in, what they can do, and when their access ends.', el: <Frame line="You decide who gets in" size={96}><Phone g={P}><Share t={9} email={0} restrict={0} dl={0} chat={0} exp={99} /></Phone><M x={1000} y={at(P, 0, 640)[1]} w={230} look={[-1, -0.1]} /></Frame>},
  {n: 'Action', t: '50 s', vo: 'So run your next client project on Drumee.', el: <Frame line="Run your next client project on" size={71} y={290}><div style={{position: 'absolute', left: 540 - 102 * 4.6, top: 366, width: 204 * 4.6, height: 42 * 4.6}}><Img src={staticFile('brand/logo.svg')} style={{width: '100%', height: '100%'}} /></div><div style={{position: 'absolute', left: 0, right: 0, top: 610, display: 'flex', justifyContent: 'center', gap: 28}}><Img src={staticFile('brand/app-store.svg')} style={{height: 84}} /><Img src={staticFile('brand/google-play.png')} style={{height: 84}} /></div><Phone g={{...P, y: 772 + PH * 1.1 + 31}}><ChatIntro t={9} mine={0} theirs={1} third={2} /></Phone></Frame>},
];

export const Page: React.FC = () => {
  const k = 0.46, w = VW * k, h = VH * k, gx = 46, gy = 236;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: FONT, color: INK}}>
      {SCENES.map((s, i) => {
        const x = 60 + (i % 6) * (w + gx), y = 60 + Math.floor(i / 6) * (h + gy);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w}}>
            <div style={{position: 'relative', width: w, height: h, borderRadius: 26, overflow: 'hidden', boxShadow: '0 0 0 1px #E1E0EB'}}><div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, transform: `scale(${k})`, transformOrigin: '0 0'}}>{s.el}</div></div>
            <div style={{marginTop: 20, fontSize: 27, fontWeight: 640, letterSpacing: '-0.02em'}}>{i + 1}. {s.n} <span style={{color: '#8E8CA8', fontWeight: 500}}>{s.t}</span></div>
            <div style={{marginTop: 8, fontSize: 25, lineHeight: 1.28, fontWeight: 460, letterSpacing: '-0.015em', color: '#4A4866'}}>{s.vo}</div>
          </div>
        );
      })}
    </div>
  );
};
export const PAGE = {w: Math.round(120 + 6 * 1080 * 0.46 + 5 * 46), h: Math.round(60 + 3 * (1920 * 0.46 + 236))};
void C; void Glyph; void Check; void Video;
