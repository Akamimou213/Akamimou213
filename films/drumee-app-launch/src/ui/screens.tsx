import React from 'react';
import {ArrowLeft, ArrowUpDown, AtSign, BellOff, Calendar as Cal, Check, ChevronDown, ChevronLeft, ChevronRight, Columns2, Download, Folder, Globe, Info, KeyRound, LayoutGrid, Link2, List, ListFilter, Mail, MessageCircle, MessageSquare, Mic, PencilLine, PhoneOff, Pin, Plus, Reply, ShieldCheck, Smile, SquareCheckBig, SquarePen, Trash2, Users, Video, VideoOff, X} from 'lucide-react';
import {Img, staticFile} from 'remotion';
import {clamp, E, inv, lerp, mix, press, spring, tw} from '../lib/motion';
import {At, Box, C, Composer, Face, Glyph, Header, pill, PH, PW, Round, Status, Txt} from './kit';

const Plate: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#fff'}) => <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: bg, overflow: 'hidden'}}>{children}</div>;
const Fab: React.FC = () => <Box x={327.500} y={709.500} w={55} h={55} r={27.500} bg={C.ind} sh="0 6px 16px rgba(50,40,160,.28)"><At x={27.500} y={27.500}><Plus size={23} color="#fff" strokeWidth={1.900} /></At></Box>;

// ---------- Files
export const FILE = {x: 142, y: 612, w: 115, h: 91.500};
export const PageArt: React.FC<{w: number; h: number}> = ({w, h}) => {
  const u = w / 100, R = (x: number, y: number, a: number, b: number, c: string, r = 1) => <div key={`${x}-${y}-${a}`} style={{position: 'absolute', left: x * u, top: y * u, width: a * u, height: b * u, borderRadius: r * u, background: c}} />;
  return <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'hidden', background: '#fff'}}>
    {[R(6, 6, 12, 5, C.vio, 1.200), R(56, 7.400, 9, 2.200, '#CFCDE6'), R(68, 7.400, 9, 2.200, '#CFCDE6'), R(81, 5.600, 13, 5.800, '#0F0D26', 3), R(6, 20, 50, 6, '#1B1836', 1.500), R(6, 29, 38, 6, '#1B1836', 1.500), R(6, 40, 40, 2.200, '#CFCDE6'), R(6, 44.400, 32, 2.200, '#CFCDE6'), R(6, 51, 17, 6.600, C.ind, 3.300), R(60, 20, 34, 37.600, '#DAD6FF', 3), R(66, 28, 22, 3, '#fff'), R(66, 34, 15, 3, '#fff'), R(66, 44, 11, 7, C.vio, 2), R(6, 66, 27, 26, '#F0EFFA', 2.400), R(36.500, 66, 27, 26, '#F0EFFA', 2.400), R(67, 66, 27, 26, '#F0EFFA', 2.400), R(9.500, 70, 8, 8, '#BDB7FF', 2), R(40, 70, 8, 8, '#BDB7FF', 2), R(70.500, 70, 8, 8, '#BDB7FF', 2), R(9.500, 82, 18, 2, '#CFCDE6'), R(40, 82, 18, 2, '#CFCDE6'), R(70.500, 82, 18, 2, '#CFCDE6')]}
  </div>;
};
export const Files: React.FC<{t: number; tap?: number; gone?: number; count?: number}> = ({t, tap = 99, gone = 0, count = 3}) => {
  const xs = [16, 142, 269];
  const tile = (i: number, y: number, name: string, sub: string, art: React.ReactNode, extra?: React.ReactNode, o = 1, s = 1) => (
    <div key={name} style={{position: 'absolute', left: xs[i], top: y, width: 115, opacity: o, transform: `scale(${s})`, transformOrigin: '57px 46px'}}>
      <Box x={0} y={0} w={115} h={91.500} r={10} bg={C.tile} style={{overflow: 'hidden'}}>{art}</Box>
      <Txt x={57.500} y={105} s={12.600} w={520} a="center">{name}</Txt>
      {extra ?? <Txt x={57.500} y={124.500} s={11.800} c={C.mute} a="center">{sub}</Txt>}
    </div>
  );
  const fold = <At x={57.500} y={45.500}><Glyph n="folder" s={58} c={C.ind} /></At>;
  const doc = <At x={57.500} y={45.500}><Glyph n="doc" s={52} c="#3F3D56" /></At>;
  return (
    <Plate>
      <div style={{position: 'absolute', left: 16, top: 144}}><Box x={0} y={0} w={18.500} h={18.500} r={4.500} bg={C.w}><Txt x={9.250} y={9.250} s={10.500} c="#fff" a="center" w={500}>W</Txt></Box></div>
      <Txt x={41} y={153} s={14.200} c={C.mute}>External · Admin</Txt>
      <Box x={286} y={141.500} w={99} h={23} r={11.500} bg={C.lav}><Txt x={57} y={11.500} s={12} c={C.ind} a="center">Home page</Txt></Box>
      <Box x={16.500} y={176} w={68.500} h={34} r={9} bg={C.tile} b={C.line}><Txt x={13} y={17} s={14} w={520}>All</Txt><At x={49} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
      <At x={218.500} y={193}><ArrowUpDown size={16} color="#3F3D56" strokeWidth={2} /></At>
      <Box x={245} y={176} w={65} h={34} r={9} bg={C.tile} b={C.line}><Box x={33} y={3} w={29} h={28} r={7} bg="#fff" /><At x={17} y={17}><List size={14} color={C.mute} /></At><At x={47.500} y={17}><LayoutGrid size={14} color={C.ink} /></At></Box>
      <At x={333} y={193}><Trash2 size={13.500} color="#3F3D56" strokeWidth={2} /></At><Txt x={344} y={193} s={12.200}>Trash</Txt>
      <Txt x={16} y={237.500} s={14.200} c={C.mute}>Folders</Txt><At x={81} y={237.500}><ChevronDown size={12} color={C.mute} /></At>
      {['Contracts', 'Assets', 'Marketing'].map((n, i) => tile(i, 261.500, n, 'Folder', fold))}
      {['Meeting notes', 'Specs', 'Design'].map((n, i) => tile(i, 421.500, n, 'Folder', fold))}
      <Txt x={16} y={588.500} s={14.200} c={C.mute}>Documentation</Txt><At x={132} y={588.500}><ChevronDown size={12} color={C.mute} /></At>
      {tile(0, 612, 'Project brief', 'Document · 36 KB', doc)}
      {tile(1, 612, 'Homepage design', '', <PageArt w={115} h={92} />, <div style={{position: 'absolute', left: 0, width: 115, top: 116, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, fontSize: 11.800, color: C.mute}}>PDF<span style={{display: 'inline-flex', alignItems: 'center', gap: 3, background: C.lav, color: C.ind, borderRadius: 9, padding: '1px 7px', fontWeight: 560}}><MessageCircle size={11} color={C.ind} strokeWidth={2.200} />{count}</span></div>, 1 - gone, press(t, tap, 0.1))}
      <Fab />
      <Header />
    </Plate>
  );
};

// ---------- Chat
export const Bubble: React.FC<{x?: number; right?: number; y: number; text: string[]; mine?: boolean; w: number; s?: number; o?: number; ox?: string; h?: number}> = ({x, right, y, text, mine, w, s = 1, o = 1, ox, h}) => (
  <div style={{position: 'absolute', left: x, right, top: y, width: w, height: h ?? 20 + text.length * 22, borderRadius: mine ? '18px 18px 5px 18px' : '5px 18px 18px 18px', background: mine ? C.mine : '#fff', boxShadow: mine ? undefined : `inset 0 0 0 1px ${C.line}`, transform: `scale(${s})`, transformOrigin: ox ?? (mine ? '100% 100%' : '0% 0%'), opacity: o}}>
    {text.map((l, i) => <div key={i} style={{position: 'absolute', left: 14, top: 10 + i * 22, fontSize: 15.600, lineHeight: '22px', whiteSpace: 'nowrap', letterSpacing: '-0.012em', color: C.ink}}>{l}</div>)}
  </div>
);
export const ChatIntro: React.FC<{t: number; mine: number; theirs: number; third: number; title?: number}> = ({t, mine, theirs, third}) => (
  <Plate bg={C.chat}>
    <Txt x={201} y={160} s={12.400} w={520} c={C.mute} a="center">Today</Txt>
    <Bubble right={16} y={188} w={276} mine text={['The new homepage is ready,', 'have a look']} s={spring(t, mine, 300, 21)} o={clamp((t - mine) / 0.05)} />
    {t > mine + 0.25 && <Txt x={386} y={266} s={11} c={C.mute} a="right">2:41 PM</Txt>}
    {t > theirs && <><Face n="brenda" x={29} y={305} d={24 * spring(t, theirs, 300, 20)} /><Txt x={49} y={299} s={13.200} w={520} c={C.mute}>Brenda Lucy</Txt></>}
    <Bubble x={49} y={314} w={266} text={['Love it! Can we make', 'the logo bigger?']} s={spring(t, theirs, 300, 21)} o={clamp((t - theirs) / 0.05)} />
    {t > third && <><Face n="lucas" x={29} y={419} d={24 * spring(t, third, 300, 20)} /><Txt x={49} y={413} s={13.200} w={520} c={C.mute}>Lucas Zoe</Txt></>}
    <Bubble x={49} y={428} w={224} text={['Sure, new version by noon']} s={spring(t, third, 300, 21)} o={clamp((t - third) / 0.05)} />
    <Header />
  </Plate>
);
// the client's request, close up; long press opens the message menu
export const REQ = {x: 49, y: 300, w: 300, h: 64};
export const ChatTask: React.FC<{t: number; hold: number; pick: number; gone: number}> = ({t, hold, pick, gone}) => {
  const m = spring(t, hold + 0.1, 340, 24) * (1 - tw(t, pick + 0.1, pick + 0.24)), dim = 0;
  const rows: [React.ReactNode, string][] = [[<Reply key="a" size={18} color="#3F3D56" />, 'Reply'], [<Pin key="b" size={18} color="#3F3D56" />, 'Pin message'], [<SquareCheckBig key="c" size={18} color={C.ind} />, 'Turn into a task']];
  return (
    <Plate bg={C.chat}>
      <Bubble right={16} y={164} w={224} mine text={['Sure, new version by noon']} />
      <Txt x={386} y={222} s={11} c={C.mute} a="right">2:44 PM</Txt>
      <Face n="brenda" x={29} y={291} d={24} /><Txt x={49} y={285} s={13.200} w={520} c={C.mute}>Brenda Lucy</Txt>
      <Bubble x={REQ.x} y={REQ.y} w={REQ.w} text={['Could you finalize the homepage', 'copy by Wednesday?']} s={press(t, hold, 0.04)} ox="50% 50%" o={1 - gone} />
      {m > 0.01 && <Box x={49} y={376} w={226} h={150} r={18} bg="#fff" sh="0 14px 40px rgba(30,22,90,.2)" b={C.line} style={{transform: `scale(${lerp(0.5, 1, m)})`, transformOrigin: '10% 0%', opacity: clamp(m * 2)}}>
        {rows.map(([i, s], k) => <React.Fragment key={s}>{k === 2 && <Box x={7} y={101} w={212} h={42} r={12} bg={mix('#F3F1FF', '#D9D5FF', inv(pick - 0.05, pick + 0.02, t))} />}<At x={30} y={28 + k * 47}>{i}</At><Txt x={54} y={28 + k * 47} s={15.200} w={k === 2 ? 600 : 460} c={k === 2 ? C.ind : C.ink}>{s}</Txt></React.Fragment>)}
      </Box>}
      {dim > 0 && null}
      <Composer />
      <Header back dots title="# General" sub="Website Redesign · External" />
    </Plate>
  );
};
export const JOIN = {x: 70, y: 402, w: 120, h: 38};
export const ChatMeet: React.FC<{t: number; born: number; tap: number}> = ({t, born, tap}) => {
  const q = spring(t, born, 260, 22);
  return (
    <Plate bg={C.chat}>
      <Face n="brenda" x={29} y={159} d={24} /><Txt x={49} y={153} s={13.200} w={520} c={C.mute}>Brenda Lucy</Txt>
      <Bubble x={49} y={168} w={238} text={['The copy looks great. Quick', 'call to go over the launch?']} />
      <Txt x={49} y={246} s={11} c={C.mute}>2:58 PM</Txt>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - q) * 60}px) scale(${lerp(0.86, 1, q)})`, transformOrigin: '49px 440px', opacity: clamp((t - born) / 0.08)}}>
        <Face n="julie" x={29} y={317} d={24} />
        <Box x={49} y={304} w={330} h={152} r={16} bg="#fff" b={C.line}>
          <Box x={16} y={16} w={46} h={46} r={11} bg={C.lav}><At x={23} y={23}><Video size={22} color={C.ind} strokeWidth={1.900} /></At></Box>
          <Txt x={74} y={29} s={15.600} w={620}>Website Redesign</Txt>
          <Box x={74} y={45} w={9} h={9} r={4.500} bg="#17803F" /><Txt x={89} y={50} s={13.200} c={C.mute}>Live · Julie Tran started a meeting</Txt>
          <Box x={JOIN.x - 49} y={JOIN.y - 304} w={JOIN.w} h={JOIN.h} r={10} bg={C.ind} style={{transform: `scale(${press(t, tap, 0.1)})`}}><Txt x={60} y={19} s={14.400} w={600} c="#fff" a="center">Join meeting</Txt></Box>
        </Box>
      </div>
      <Composer />
      <Header back dots title="# General" sub="Website Redesign · External" />
    </Plate>
  );
};

// ---------- Mail (phone version of the inbox shown on drumee.com)
const MAIL: [string, string, string, string, string?][] = [
  ['Brenda Lucy', 'Re: Homepage design', 'We love it. Here are our last comments', '09:48', 'brenda'],
  ['Lucas Zoe', 'Style guide, final version', 'The new colours are in the PDF', '09:31', 'lucas'],
  ['Julie Tran', 'Agenda for Thursday', 'Three points before the client check-in', '09:12', 'julie'],
  ['Accounts', 'Invoice for January', 'Your invoice is ready to view', '08:47'],
  ['Aaron', 'Sitemap and wireframes', 'Both are in the Design folder now', 'Yesterday'],
  ['Legal', 'Contract, signed copy', 'Signed by both sides, page 4 updated', 'Yesterday'],
];
export const MAILROW = (i: number) => 226 + i * 92;
export const MailRow: React.FC<{i: number; hot?: number}> = ({i, hot = 0}) => {
  const [n, s, p, d, f] = MAIL[i];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: 92, background: mix('#FFFFFF', '#F1EFFF', hot), boxShadow: `inset 0 -1px 0 ${C.line}`}}>
      {f ? <Face n={f as 'julie'} x={38} y={38} d={40} /> : <Box x={18} y={18} w={40} h={40} r={20} bg="#EDECF8"><Txt x={20} y={20} s={16} w={600} c={C.ind} a="center">{n[0]}</Txt></Box>}
      {i < 3 && <Box x={71} y={19} w={8} h={8} r={4} bg={C.vio} />}
      <Txt x={i < 3 ? 85 : 71} y={23} s={15.400} w={i < 3 ? 620 : 520}>{n}</Txt><Txt x={386} y={23} s={12} c={C.mute} a="right">{d}</Txt>
      <Txt x={71} y={44} s={14.200} w={i < 3 ? 560 : 460}>{s}</Txt><Txt x={71} y={65} s={13.200} c={C.mute}>{p}</Txt>
    </div>
  );
};
export const Inbox: React.FC<{hide?: number[]}> = ({hide = []}) => (
  <Plate>
    {MAIL.map((_, i) => hide.includes(i) ? null : <div key={i} style={{position: 'absolute', left: 0, top: MAILROW(i)}}><MailRow i={i} /></div>)}
    <Box x={0} y={0} w={PW} h={226} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}>
      <Status /><Round x={36.500} y={91}><ArrowLeft size={18} color="#3F3D56" strokeWidth={2} /></Round><Txt x={201} y={91} s={17} w={620} a="center">Inbox</Txt><Round x={365} y={91}><SquarePen size={17} color="#3F3D56" strokeWidth={2} /></Round>
      <Box x={16} y={126} w={370} h={38} r={19} bg={C.tile} b={C.line}><Txt x={18} y={19} s={13.800} c={C.mute}>Search mail</Txt></Box>
      <Box x={16} y={178} w={82} h={32} r={16} bg={C.ink}><Txt x={41} y={16} s={13} w={560} c="#fff" a="center">All mail</Txt></Box>
      {['Unread', 'Work', 'Starred'].map((s, i) => <Box key={s} x={106 + i * 84} y={178} w={76} h={32} r={16} b={C.line}><Txt x={38} y={16} s={13} c="#3F3D56" a="center">{s}</Txt></Box>)}
    </Box>
  </Plate>
);

// ---------- Tasks
export type Task = {n: string; p: 'High' | 'Medium' | 'Low'; d: string; who: 'julie' | 'lucas' | 'brenda' | 'AR'};
export const COLS: {n: string; bg: string; tag: string; dot: string; items: Task[]}[] = [
  {n: 'To do', bg: '#F3F3F5', tag: '#DEDEE2', dot: '#A3A3AB', items: [{n: 'QA mobile layouts', p: 'High', d: 'Jan 14', who: 'lucas'}, {n: 'Newsletter template', p: 'Low', d: 'Jan 18', who: 'julie'}]},
  {n: 'In progress', bg: '#EFEDFF', tag: '#BDB6FF', dot: C.ind, items: [{n: 'Landing page wireframe', p: 'High', d: 'Jan 12', who: 'julie'}, {n: 'Design system update', p: 'Low', d: 'Jan 15', who: 'AR'}, {n: 'Publish style guide', p: 'High', d: 'Jan 12', who: 'lucas'}]},
  {n: 'To review', bg: '#FCF0E2', tag: '#F8D9B0', dot: C.high, items: [{n: 'Mobile app UI review', p: 'High', d: 'Jan 13', who: 'brenda'}, {n: 'User onboarding flow', p: 'Medium', d: 'Jan 14', who: 'AR'}]},
  {n: 'Complete', bg: '#E2F6EB', tag: '#A9E2C3', dot: C.low, items: [{n: 'Competitor analysis', p: 'Medium', d: 'Jan 8', who: 'lucas'}, {n: 'Sitemap', p: 'Low', d: 'Jan 7', who: 'julie'}]},
];
export const CARD = {w: 276, h: 132};
export const TaskCard: React.FC<{q: Task; col?: number; face?: number; date?: number}> = ({q, col = 0, face = 1, date = 1}) => (
  <Box x={0} y={0} w={CARD.w} h={CARD.h} r={14} bg="#fff">
    <Txt x={13} y={22} s={14.800} w={600}>{q.n}</Txt>
    <div style={{position: 'absolute', left: 13, top: 43, display: 'flex', gap: 8}}>{pill(q.p, q.p === 'High' ? C.high : q.p === 'Low' ? C.low : C.med)}<div style={{opacity: date}}>{pill(q.d, '#F3F4F6', '#3F3D56')}</div></div>
    <At x={167} y={59}><Folder size={13} color={C.mute} /></At><Txt x={178} y={59} s={12.200} c={C.mute}>Homepage</Txt>
    <div style={{position: 'absolute', left: 13, top: 87}}>{pill(COLS[col].n, col ? COLS[col].bg : '#F6F6F8', '#26243A', COLS[col].dot)}</div>
    <div style={{opacity: face}}><Face n={q.who} x={246} y={103} d={30} /></div>
  </Box>
);
export const Column: React.FC<{i: number; h: number; shift?: number; count?: number; children?: React.ReactNode; cards?: number}> = ({i, h, shift = 0, count, children, cards = 9}) => {
  const c = COLS[i];
  return (
    <Box x={0} y={0} w={296} h={h} r={18} bg={c.bg} style={{overflow: 'hidden'}}>
      <Box x={10} y={12} w={c.n.length * 7.800 + 42} h={25} r={12.500} bg={c.tag}><Box x={12} y={8.500} w={8} h={8} r={4} bg={c.dot} /><Txt x={28} y={12.500} s={14} w={600}>{c.n}</Txt></Box>
      <Txt x={c.n.length * 7.800 + 62} y={24.500} s={14.500} w={520} c={C.mute}>{count ?? c.items.length}</Txt>
      <At x={273} y={24.500}><BellOff size={14} color={C.mute} /></At>
      {c.items.slice(0, cards).map((q, k) => <div key={q.n} style={{position: 'absolute', left: 10, top: 50 + shift + k * 143}}><TaskCard q={q} col={i} /></div>)}
      {children}
    </Box>
  );
};
export const BoardBar: React.FC<{w: number}> = ({w}) => (
  <><Box x={0} y={0} w={116} h={34} r={9} bg="#fff" b={C.line}><At x={22} y={17}><Columns2 size={15} color="#3F3D56" /></At><Txt x={38} y={17} s={14} w={520}>Board</Txt><At x={95} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
    <Box x={w - 84} y={0} w={84} h={34} r={9} bg="#fff" b={C.line}><At x={21} y={17}><ListFilter size={15} color="#3F3D56" /></At><Txt x={36} y={17} s={14} w={520}>Filter</Txt></Box></>
);

// ---------- Calendar
export const CALX = (d: number) => 54 + d * 128;
export const CalendarCard: React.FC<{t: number; land: number}> = ({t, land}) => (
  <Box x={0} y={0} w={704} h={392} r={22} bg="#fff" style={{overflow: 'hidden'}}>
    <Box x={18} y={18} w={104} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><Cal size={15} color="#3F3D56" /></At><Txt x={37} y={17} s={14} w={520}>Week</Txt><At x={86} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
    <At x={262} y={35}><ChevronLeft size={16} color={C.ink} /></At><Txt x={352} y={35} s={15.500} w={620} a="center">Jan 11 - Jan 17 2027</Txt><At x={442} y={35}><ChevronRight size={16} color={C.ink} /></At>
    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <React.Fragment key={d}><Txt x={CALX(i) + 64} y={84} s={13} c={C.mute} a="center">{d}</Txt><Txt x={CALX(i) + 64} y={106} s={16.500} w={620} c={i === 2 ? C.ind : '#3F3D56'} a="center">{11 + i}</Txt></React.Fragment>)}
    {[0, 1, 2, 3].map((r) => <React.Fragment key={r}><Txt x={46} y={190 + r * 58} s={12.400} c={C.mute} a="right">{`${10 + r}:00`}</Txt><Box x={56} y={190 + r * 58} w={640} h={1} bg="#ECEBF3" /></React.Fragment>)}
    {[[1, 0, 'Sprint review', '10:00 - 10:45'], [3, 1, 'Client check-in', '11:00 - 11:30']].map(([d, r, n, h]) => <Box key={n as string} x={CALX(d as number) + 4} y={191 + (r as number) * 58} w={120} h={52} r={4} bg="#E4E1FF"><Box x={0} y={0} w={4} h={52} bg={C.ind} r={2} /><Txt x={12} y={17} s={12.800} w={620}>{n}</Txt><Txt x={12} y={35} s={11.600}>{h}</Txt></Box>)}
    {t >= land && <Box x={CALX(2) - 6 + 4} y={127} w={132} h={30} r={8} bg={mix('#D7D2FF', '#EFEDFB', inv(land, land + 0.6, t))}><Box x={11} y={11} w={8} h={8} r={4} bg={C.high} /><Txt x={25} y={15} s={12.400} w={620}>Homepage copy</Txt></Box>}
  </Box>
);

// ---------- Meeting
export const TILE = (i: number) => ({x: i % 2 ? 207 : 12.500, y: i < 2 ? 130 : 437, w: 182, h: 294});
export const Person: React.FC<{n: 'julie' | 'lucas' | 'brenda' | 'AR'; w: number; h: number; name: string; r: number; label?: number; host?: boolean; zoom?: number}> = ({n, w, h, name, r, label = 1, host, zoom = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: r, overflow: 'hidden', background: '#07060F'}}>
    {n === 'AR' ? <div style={{position: 'absolute', left: '50%', top: '50%', width: Math.min(w, h) * 0.62, height: Math.min(w, h) * 0.62, transform: 'translate(-50%,-50%)', borderRadius: '50%', background: '#6E68CF', color: '#fff', fontWeight: 600, fontSize: Math.min(w, h) * 0.24, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '-0.02em'}}>AR</div>
      : <Img src={staticFile(`app/${n}.jpg`)} style={{position: 'absolute', left: '-3%', top: '-2%', width: '106%', height: '106%', objectFit: 'cover', objectPosition: n === 'lucas' ? '62% 40%' : '50% 40%', transform: `scale(${zoom})`}} />}
    {label > 0.01 && <div style={{position: 'absolute', left: w * 0.07, bottom: w * 0.055, right: host ? w * 0.34 : w * 0.07, height: w * 0.175, borderRadius: w * 0.05, background: 'rgba(22,20,34,.52)', color: '#fff', fontWeight: 600, fontSize: w * 0.082, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: label}}>{name}</div>}
  </div>
);
export const PEOPLE: ['AR' | 'lucas' | 'brenda' | 'julie', string][] = [['julie', 'Julie Tran'], ['lucas', 'Lucas Zoe'], ['brenda', 'Brenda Lucy'], ['AR', 'Alex R']];
export const Meeting: React.FC<{t: number; born: number; hide?: boolean}> = ({t, born, hide}) => (
  <Plate bg="#17171A">
    <Status c="#fff" /><Round x={36.500} y={91} dark><ArrowLeft size={18} color="#fff" strokeWidth={2} /></Round><Txt x={201} y={91} s={16.400} w={600} c="#fff" a="center">Website Redesign</Txt>
    {!hide && PEOPLE.map(([n, name], i) => { const q = TILE(i), s = spring(t, born + i * 0.07, 260, 20); return s <= 0.01 ? null : <div key={n} style={{position: 'absolute', left: q.x, top: q.y, transform: `scale(${s})`, transformOrigin: `${q.w / 2}px ${q.h / 2}px`}}><Person n={n} w={q.w} h={q.h} name={name} r={18} /></div>; })}
    <Box x={12.500} y={744} w={377} h={82} r={24} bg="#27272A">
      {([[Mic, 'Mute'], [VideoOff, 'Camera'], [Smile, 'React'], [MessageSquare, 'Chat'], [Users, 'People'], [PhoneOff, 'Leave']] as [typeof Mic, string][]).map(([I, s], i) => <Box key={s} x={10 + i * 61} y={10} w={52.500} h={61} r={18} bg={i === 1 ? '#fff' : i === 5 ? C.red : '#3F3F46'}><At x={26} y={22}><I size={21} color={i === 1 ? '#111' : '#fff'} strokeWidth={1.700} /></At><Txt x={26} y={44} s={11.200} w={600} c={i === 1 ? '#111' : '#fff'} a="center">{s}</Txt></Box>)}
    </Box>
  </Plate>
);

// ---------- Secure share
const Switch: React.FC<{x: number; y: number; on: number}> = ({x, y, on}) => <Box x={x} y={y} w={38} h={23} r={11.500} bg={mix('#6F6D88', C.ind, on)}><Box x={lerp(3, 18, on)} y={3} w={17} h={17} r={8.500} bg="#fff" /></Box>;
const Tick: React.FC<{x: number; y: number; on: number; s?: number}> = ({x, y, on, s = 21}) => <Box x={x} y={y} w={s} h={s} r={4.500} bg={mix('#FFFFFF', C.ind, on)} b={mix('#D9D8E4', C.ind, on)}>{on > 0.02 && <At x={s / 2} y={s / 2} s={on}><Check size={s * 0.78} color="#fff" strokeWidth={3.200} /></At>}</Box>;
export const EMAILTICK = {x: 344, y: 500, s: 17};
export const Share: React.FC<{t: number; email: number; restrict: number; dl: number; chat: number; exp: number; scroll?: number}> = ({t, email, restrict, dl, chat, exp, scroll = 0}) => {
  const on = (a: number) => spring(t, a, 420, 24), hot = (a: number) => clamp(on(a));
  const opt = (y: number, I: typeof Download, s: string, a: number) => <Box x={16.500} y={y} w={369} h={46} r={11} bg={mix('#FFFFFF', '#F3F1FF', hot(a))} b={mix('#E1E0EB', C.ind, hot(a))}><At x={23} y={23}><I size={18} color={C.ind} strokeWidth={1.900} /></At><Txt x={46} y={23} s={15}>{s}</Txt><Tick x={335} y={12.500} on={hot(a)} /></Box>;
  return (
    <Plate>
      <div style={{position: 'absolute', left: 0, top: -scroll, width: PW}}>
        <Txt x={16.500} y={140} s={16.500} w={620}>Recipient mode</Txt><Txt x={16.500} y={163} s={12.200}>Users can view by default. Select additional permissions below.</Txt>
        {opt(189, Download, 'Can Download', dl)}{opt(244, MessageSquare, 'Can Chat', chat)}{opt(299, PencilLine, 'Can Edit', 999)}
        <Txt x={16.500} y={388} s={16.500} w={620}>Access Management</Txt>
        <Box x={16.500} y={415} w={369} h={62} r={11} b={C.line}><At x={23} y={31}><Globe size={18} color={C.mute} strokeWidth={1.800} /></At><Txt x={46} y={21} s={14.400}>Public Share</Txt><Txt x={46} y={41} s={12.400} c={C.mute}>Anyone with the link can view</Txt><Box x={337} y={22} w={17.500} h={17.500} r={9} b="#B5B3C8" bw={1.600} /></Box>
        <Box x={16.500} y={486} w={369} h={242} r={11} bg="#F3F1FF" b={C.ind}>
          <At x={23} y={31}><ShieldCheck size={19} color={C.ind} strokeWidth={1.800} /></At><Txt x={46} y={21} s={14.400}>Secure Share</Txt><Txt x={46} y={41} s={12.400} c={C.mute}>Protect shared content with access controls</Txt>
          <Box x={337} y={22} w={17.500} h={17.500} r={9} b={C.ind} bw={1.800}><Box x={4.200} y={4.200} w={9} h={9} r={4.500} bg={C.vio} /></Box>
          <Box x={13} y={62} w={343} h={94} r={9} bg="#fff"><At x={23} y={30}><Mail size={18} color="#3F3D56" strokeWidth={1.700} /></At><Txt x={45} y={20} s={14.400}>Require email to view</Txt><Txt x={45} y={39.500} s={12.400} c={C.mute}>Viewer must enter their email</Txt><Tick x={314} y={21} on={hot(email)} s={17} /><Txt x={12} y={71.500} s={11.900} c={C.mute}>Restrict access to specific emails or domains</Txt><At x={264} y={71.500}><Info size={13} color={C.mute} /></At><Switch x={293} y={60} on={hot(restrict)} /></Box>
          <Box x={13} y={168} w={343} h={62} r={9} bg="#fff"><At x={23} y={31}><KeyRound size={18} color="#3F3D56" strokeWidth={1.700} /></At><Txt x={45} y={21} s={14.400}>Add password protection</Txt><Txt x={45} y={40.500} s={12.400} c={C.mute}>Set a password for access</Txt><Tick x={314} y={22} on={hot(restrict + 0.3)} s={17} /></Box>
        </Box>
        <Txt x={16.500} y={770} s={16.500} w={620}>Link Expiration</Txt><Switch x={347} y={759} on={hot(exp)} />
        {hot(exp) > 0.02 && <Box x={16.500} y={794} w={369} h={52 * hot(exp)} r={11} bg="#F3F1FF" b={C.ind} style={{overflow: 'hidden', opacity: hot(exp)}}><At x={24} y={26}><Cal size={18} color={C.ind} strokeWidth={1.900} /></At><Txt x={46} y={26} s={15} w={560}>Friday, January 29</Txt><Txt x={353} y={26} s={13} c={C.mute} a="right">18:00</Txt></Box>}
        <Box x={16.500} y={794 + 62 * hot(exp)} w={369} h={49} r={11} bg={C.ind}><At x={140} y={24.500}><Link2 size={19} color="#fff" strokeWidth={2} /></At><Txt x={196} y={24.500} s={16} w={520} c="#fff" a="center">Get link</Txt></Box>
      </div>
      <Box x={0} y={0} w={PW} h={118} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Round x={36.500} y={91}><ArrowLeft size={18} color="#3F3D56" strokeWidth={2} /></Round><Txt x={201} y={91} s={16.400} w={600} a="center">File secure share</Txt></Box>
    </Plate>
  );
};
export {X, AtSign, E};
