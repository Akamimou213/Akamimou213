import React from 'react';
import {ArrowLeft, Bell, ChevronDown, ChevronLeft, ChevronRight, Columns2, EllipsisVertical, List, ListFilter, Mail, MessageCircle, Plus, Search, Trash2, UserPlus, Users, X as Close} from 'lucide-react';
import {clamp, hash, inv, lerp, mix, press, spring} from '../lib/motion';
import {At, Box, C, Composer, Face, Glyph, Header, PH, PW, Round, Status, Txt} from '../ui/kit';
import {Bubble, Column, PageArt, TaskCard} from '../ui/screens';

const Plate: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#fff'}) => <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: bg, overflow: 'hidden'}}>{children}</div>;
type F = 'julie' | 'lucas' | 'brenda';
const NEW = ['Bob Le', 'Mina Ho', 'Kim Vo', 'Minh Tran', 'Sara Bell', 'Tom Reed', 'Nora Lind', 'Omar Haddad', 'Eva Rossi', 'Paul Roy', 'Lena Koch'];
const TINT = ['#6E68CF', '#4F8FBF', '#8A6FC7', '#5B9C86', '#C07A5B', '#7A7F99'];
export const Ava: React.FC<{name: string; f?: F; x: number; y: number; d: number; i: number; grey?: boolean}> = ({name, f, x, y, d, i, grey}) => f ? <Face n={f} x={x} y={y} d={d} /> : <Box x={x - d / 2} y={y - d / 2} w={d} h={d} r={d / 2} bg={grey ? '#8E8CA8' : TINT[i % TINT.length]}><Txt x={d / 2} y={d / 2} s={d * 0.38} w={600} c="#fff" a="center">{name.split(' ').map((q) => q[0]).join('')}</Txt></Box>;

// A list where new people arrive on top and push the others down.
const flow = (t: number, adds: number[], pitch: number) => {
  const s = adds.map((a) => spring(t, a, 300, 25));
  return {base: s.reduce((p, q) => p + q, 0) * pitch, fresh: adds.map((_, j) => s.slice(j + 1).reduce((p, q) => p + q, 0) * pitch), s, n: adds.filter((a) => t >= a).length};
};
const TEAM: [string, F?][] = [['Alice Martin'], ['Alex R'], ['Aaron'], ['Lucas Zoe', 'lucas'], ['Julie Tran', 'julie']];
export const TEAMY = 196, TEAMP = 74;
// The team before Drumee: a plain list with no brand on it, so nobody thinks Drumee charges per seat.
export const TeamLive: React.FC<{t: number; adds: number[]; tap: number}> = ({t, adds, tap}) => {
  const f = flow(t, adds, TEAMP);
  const row = (n: string, face: F | undefined, y: number, fresh: boolean, i: number, p = 1, o = 1) => (
    <Box key={n} x={14} y={y} w={374} h={66} r={16} bg={fresh ? '#17142F' : '#fff'} sh="0 1px 3px rgba(20,16,50,.06)" style={{opacity: o, transform: fresh ? `translateX(${(1 - p) * 90}px) scale(${lerp(0.82, 1, p)})` : undefined}}>
      <Ava name={n} f={face} x={38} y={33} d={42} i={i} grey />
      <Txt x={70} y={33} s={17} w={600} c={fresh ? '#fff' : C.ink}>{n}</Txt>
      <Txt x={356} y={33} s={14.5} w={fresh ? 560 : 450} c={fresh ? '#C9C7DC' : '#8E8CA8'} a="right">{fresh ? 'Joined' : 'Team'}</Txt>
    </Box>
  );
  return (
    <Plate bg="#F6F6F8">
      {TEAM.map(([n, face], i) => row(n, face, TEAMY + i * TEAMP + f.base, false, i))}
      {adds.map((a, j) => t < a ? null : row(NEW[j], undefined, TEAMY + f.fresh[j], true, j, f.s[j], clamp((t - a) / 0.05)))}
      <Box x={0} y={0} w={PW} h={184} bg="#F6F6F8"><Status /><Txt x={18} y={104} s={30} w={680}>Your team</Txt><Txt x={18} y={142} s={16} c="#6F6D88">{5 + f.n} people</Txt><Box x={340} y={84} w={44} h={44} r={22} bg="#17142F" style={{transform: `scale(${press(t, tap, 0.16)})`}}><At x={22} y={22}><UserPlus size={20} color="#fff" strokeWidth={2.2} /></At></Box></Box>
    </Plate>
  );
};

// The same team, now in Drumee. The client is in the list too, with a smaller role.
export const MEMBERS: [string, string, F?][] = [['Julie Tran', 'Admin', 'julie'], ['Lucas Zoe', 'Editor', 'lucas'], ['Brenda Lucy', 'Viewer', 'brenda'], ['Alex R', 'Editor'], ['Aaron', 'Editor']];
export const MEMY = 186, MEMP = 68;
const Role: React.FC<{x: number; y: number; s: string; hot?: number; k?: number; arrow?: boolean}> = ({x, y, s, hot = 0, k = 1, arrow}) => <Box x={x} y={y} w={76} h={30} r={15} bg={mix('#F4F5F6', '#5950FF', hot)} style={{transform: `scale(${k})`}}><Txt x={arrow ? 32 : 38} y={15} s={13} w={560} c={mix('#5D5B7D', '#FFFFFF', hot)} a="center">{s}</Txt>{arrow && <At x={62} y={15.5}><ChevronDown size={12} color={mix('#5D5B7D', '#FFFFFF', hot)} strokeWidth={2.4} /></At>}</Box>;
export const MembersLive: React.FC<{t: number; adds: number[]; born: number; faces: number}> = ({t, adds, born, faces}) => {
  const f = flow(t, adds, MEMP);
  return (
    <Plate>
      {MEMBERS.map(([n, r, face], i) => { const p = spring(t, born + i * 0.05, 260, 24); return (
        <Box key={n} x={14} y={MEMY + i * MEMP + f.base + (1 - p) * 40} w={374} h={62} r={14} bg="#fff" b={C.line} style={{opacity: clamp(p * 1.6)}}>
          {(t >= faces || i > 3) && <Ava name={n} f={face} x={34} y={31} d={40} i={i > 3 ? 4 : 0} />}<Txt x={64} y={31} s={16.5} w={600}>{n}</Txt><Role x={286} y={16} s={r} />
        </Box>); })}
      {adds.map((a, j) => t < a ? null : (
        <Box key={j} x={14} y={MEMY + f.fresh[j]} w={374} h={62} r={14} bg={C.lav} b="#C9C5FF" style={{opacity: clamp((t - a) / 0.05), transform: `translateX(${(1 - f.s[j]) * 90}px) scale(${lerp(0.82, 1, f.s[j])})`}}>
          <Ava name={NEW[j]} x={34} y={31} d={40} i={j} /><Txt x={64} y={31} s={16.5} w={600}>{NEW[j]}</Txt><Role x={286} y={16} s="Editor" />
        </Box>))}
      <Box x={0} y={0} w={PW} h={178} bg="#fff" />
      <Txt x={18} y={152} s={17} w={620}>Members</Txt><Box x={104} y={139} w={44} h={26} r={13} bg={C.lav} style={{transform: `scale(${1 + 0.35 * Math.max(0, ...adds.map((a) => Math.sin(Math.PI * inv(a, a + 0.24, t))))})`}}><Txt x={22} y={13} s={14} w={640} c={C.ind} a="center">{5 + f.n}</Txt></Box>
      <Box x={276} y={134} w={110} h={36} r={18} bg={C.ind}><At x={22} y={18}><UserPlus size={16} color="#fff" strokeWidth={2.2} /></At><Txt x={38} y={18} s={14.5} w={600} c="#fff">Invite</Txt></Box>
      <Header sub="Internal" />
    </Plate>
  );
};

// Who is in the workspace, and what each person can do
export const ACC = (i: number) => MEMY + i * MEMP;
export const INVITE = {x: 276, y: 134, w: 110, h: 36};
export const Access: React.FC<{t: number; add: number; open: number; pick: number; button: number}> = ({t, add, open, pick, button}) => {
  const p = spring(t, add, 300, 23), m = spring(t, open, 360, 26) * (1 - inv(pick + 0.22, pick + 0.34, t)), done = t >= pick;
  return (
    <Plate>
      <Txt x={18} y={152} s={17} w={620}>People with access</Txt>
      {t >= button && <Box {...INVITE} r={18} bg={C.ind} style={{transform: `scale(${press(t, add, 0.14)})`}}><At x={22} y={18}><UserPlus size={16} color="#fff" strokeWidth={2.2} /></At><Txt x={38} y={18} s={14.5} w={600} c="#fff">Invite</Txt></Box>}
      {([['Julie Tran', 'Admin', 'julie'], ['Lucas Zoe', 'Editor', 'lucas'], ['Alex R', 'Editor', undefined]] as [string, string, F | undefined][]).map(([n, r, f], i) => (
        <Box key={n} x={14} y={ACC(i) + 68 * p} w={374} h={62} r={14} bg="#fff" b={C.line}><Ava name={n} f={f} x={34} y={31} d={40} i={0} /><Txt x={64} y={22} s={16.5} w={600}>{n}</Txt><Txt x={64} y={42} s={12.6} c={C.mute}>Your team</Txt><Role x={286} y={16} s={r} arrow /></Box>))}
      {t >= add && <Box x={14} y={ACC(0)} w={374} h={62} r={14} bg={C.lav} b={C.ind} bw={1.6} style={{transform: `translateY(${(1 - p) * -40}px) scale(${lerp(0.7, 1, p)})`, transformOrigin: '86% 0%', opacity: clamp((t - add) / 0.05)}}><Face n="brenda" x={34} y={31} d={40} /><Txt x={64} y={22} s={16.5} w={600}>Brenda Lucy</Txt><Txt x={64} y={42} s={12.6} c={C.mute}>Client</Txt><Role x={286} y={16} s={done ? 'Viewer' : 'Editor'} arrow hot={done ? 1 : 0} k={press(t, open, 0.1) + (done ? 0.12 * Math.sin(Math.PI * inv(pick, pick + 0.25, t)) : 0)} /></Box>}
      {m > 0.01 && <Box x={208} y={ACC(0) + 56} w={166} h={144} r={18} bg="#fff" b={C.line} sh="0 18px 46px rgba(30,22,90,.24)" style={{transform: `scale(${lerp(0.4, 1, m)})`, transformOrigin: '82% 0%', opacity: clamp(m * 2)}}>
        {['Admin', 'Editor', 'Viewer'].map((s, i) => { const on = done ? i === 2 : i === 1; return <React.Fragment key={s}>{on && <Box x={7} y={7 + i * 44} w={152} h={42} r={12} bg={i === 2 ? '#DAD6FF' : C.lav} />}<Txt x={22} y={28 + i * 44} s={16} w={on ? 640 : 460} c={on ? C.ind : C.ink}>{s}</Txt></React.Fragment>; })}
      </Box>}
      <Header sub="External" />
    </Plate>
  );
};

// A phone where every part of the project sits in another app. An app leaves an empty place when its piece comes out.
export const APPS: ['files' | 'chat' | 'mail' | 'task' | 'meet', string, number, number][] = [['files', 'Files', 98, 236], ['chat', 'Chat', 304, 236], ['mail', 'Mail', 201, 412], ['task', 'Tasks', 98, 588], ['meet', 'Calls', 304, 588]];
export const HomeApps: React.FC<{t: number; out: number[]}> = ({t, out}) => (
  <Plate bg="linear-gradient(180deg,#F1F1F6,#D9D9E3)"><Status />
    {APPS.map(([g, n, x, y], i) => { const gone = t >= out[i]; return <React.Fragment key={n}><Box x={x - 44} y={y - 44} w={88} h={88} r={22} bg={gone ? 'rgba(23,20,47,.07)' : '#17142F'} sh={gone ? undefined : '0 8px 18px rgba(20,16,50,.18)'}>{!gone && <At x={44} y={44}><Glyph n={g} s={42} c="#fff" k="#17142F" /></At>}</Box><Txt x={x} y={y + 62} s={15} w={560} c="#3F3D56" a="center" style={{opacity: gone ? 0.35 : 1}}>{n}</Txt></React.Fragment>; })}
  </Plate>
);

// Home: one workspace per client. Drawn from the 2.3 release notes, not from a screenshot.
export const WS = (i: number) => 262 + i * 70;
const SPACES: [string, string, number][] = [['Website Redesign', '#7E22CE', 3], ['Brand Refresh', '#433CC5', 0], ['Product Video', '#5950FF', 1], ['Annual Report', '#2B2560', 0]];
export const Home: React.FC<{t: number; born: number; tap?: number; add?: number}> = ({t, born, tap = 99, add = 99}) => {
  const p = spring(t, add, 260, 20);
  const card = (n: string, c: string, unread: number, y: number, q: number, k = 1, hot = false, sub = 'Client workspace') => (
    <Box key={n} x={14} y={y + (1 - q) * 60} w={374} h={62} r={16} bg={hot ? C.lav : '#fff'} b={hot ? C.ind : C.line} bw={hot ? 1.6 : 1} style={{opacity: clamp(q * 1.8), transform: `scale(${k})`}}>
      <Box x={12} y={11} w={40} h={40} r={10} bg={c}>{hot ? <At x={20} y={20}><Plus size={22} color="#fff" strokeWidth={2.4} /></At> : <Txt x={20} y={20} s={18} w={520} c="#fff" a="center">{n[0]}</Txt>}</Box>
      <Txt x={64} y={22} s={16.6} w={620}>{n}</Txt><Txt x={64} y={42} s={12.8} c={C.mute}>{sub}</Txt>
      {unread > 0 ? <Box x={332} y={19} w={24} h={24} r={12} bg={C.vio}><Txt x={12} y={12} s={13} w={620} c="#fff" a="center">{unread}</Txt></Box> : <At x={346} y={31}><ChevronRight size={17} color={C.soft} /></At>}
    </Box>
  );
  return (
    <Plate bg="#FAFAFC">
      {([[Mail, 'Inbox'], [Bell, 'Alerts'], [Users, 'Contacts'], [Trash2, 'Trash']] as [typeof Mail, string][]).map(([I, s], i) => { const q = spring(t, born + i * 0.03, 300, 24); return <Box key={s} x={14 + i * 95.6} y={134} w={87} h={74} r={16} bg="#fff" b={C.line} style={{opacity: clamp(q * 2), transform: `scale(${lerp(0.8, 1, q)})`}}><At x={43.5} y={28}><I size={21} color={C.ind} strokeWidth={1.9} /></At><Txt x={43.5} y={54} s={12.8} w={520} a="center">{s}</Txt></Box>; })}
      <Txt x={18} y={238} s={15} w={600} c={C.mute}>Clients</Txt>
      {t >= add && card('Next client project', C.vio, 0, WS(0), p, lerp(0.8, 1, p), true)}
      {SPACES.map(([n, c, u], i) => card(n, c, u, WS(i) + 70 * p, spring(t, born + 0.08 + i * 0.075, 260, 22), i ? 1 : press(t, tap, 0.05)))}
      <Txt x={18} y={562 + 70 * p} s={15} w={600} c={C.mute}>Your team</Txt>
      {card('Team Space', '#3F3D56', 0, 586 + 70 * p, spring(t, born + 0.42, 260, 22), 1, false, 'Only your team')}
      <Box x={0} y={0} w={PW} h={122} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Txt x={18} y={91} s={24} w={680}>Home</Txt><Round x={315.5} y={91}><Search size={18} color="#3F3D56" strokeWidth={2} /></Round><Round x={365} y={91}><Plus size={20} color="#3F3D56" strokeWidth={2} /></Round></Box>
    </Plate>
  );
};

// The first messages: the team shares the design, the client answers under it.
export const ChatFirst: React.FC<{t: number; mine: number; pic: number; theirs: number; third: number}> = ({t, mine, pic, theirs, third}) => {
  const q = spring(t, pic, 280, 21);
  return (
    <Plate bg={C.chat}>
      <Txt x={201} y={146} s={12.4} w={520} c={C.mute} a="center">Today</Txt>
      <Bubble right={16} y={166} w={276} mine text={['The new homepage is ready,', 'have a look']} s={spring(t, mine, 300, 21)} o={clamp((t - mine) / 0.05)} />
      {t >= pic && <Box x={110} y={238} w={276} h={190} r={18} bg="#fff" b={C.line} style={{overflow: 'hidden', transform: `scale(${q})`, transformOrigin: '100% 0%'}}><PageArt w={276} h={148} /><Box x={0} y={142} w={276} h={48} bg="#fff" style={{boxShadow: `inset 0 1px 0 ${C.line}`}}><At x={24} y={24}><Glyph n="doc" s={20} c={C.ind} /></At><Txt x={42} y={24} s={14.6} w={600}>Homepage design</Txt><Txt x={260} y={24} s={12.6} c={C.mute} a="right">PDF</Txt></Box></Box>}
      {t > theirs && <><Face n="brenda" x={29} y={459} d={24 * spring(t, theirs, 300, 20)} /><Txt x={49} y={453} s={13.2} w={520} c={C.mute}>Brenda Lucy</Txt></>}
      <Bubble x={49} y={468} w={200} text={['Love it! Can we make', 'the logo bigger?']} s={spring(t, theirs, 300, 21)} o={clamp((t - theirs) / 0.05)} />
      {t > third && <><Face n="lucas" x={29} y={567} d={24 * spring(t, third, 300, 20)} /><Txt x={49} y={561} s={13.2} w={520} c={C.mute}>Lucas Zoe</Txt></>}
      <Bubble x={49} y={576} w={224} text={['Sure, new version by noon']} s={spring(t, third, 300, 21)} o={clamp((t - third) / 0.05)} />
      <Header />
    </Plate>
  );
};

const CODE = 'x7#Q9%f2&Kd8@Zw4$Lm6?Rt3!Vb5';
// A file with its own conversation. `lock` turns every line into cipher, from top to bottom.
export const ART = {x: 14, y: 134, w: 374, h: 202};
export const FileThread: React.FC<{t: number; born: number[]; art?: boolean; lock?: number}> = ({t, born, art = true, lock = 99}) => {
  const q: [F, string, string, number][] = [['brenda', 'Brenda Lucy', 'Can we make the logo bigger?', 246], ['lucas', 'Lucas Zoe', 'Sure, new version by noon', 228], ['julie', 'Julie Tran', 'Done, have a look now', 200]];
  const on = (y: number) => t >= lock + y / 1500;
  const enc = (s: string, y: number, k: number) => { if (!on(y)) return s; const live = Math.floor(clamp(t - lock, 0, 0.75) * 24); return [...s].map((c, i) => c === ' ' ? ' ' : CODE[Math.floor(hash(k * 31 + i * 7 + live * 13) * CODE.length)]).join(''); };
  const col = (y: number, c: string) => on(y) ? '#8F88E8' : c, blur = inv(lock + 0.08, lock + 0.4, t);
  return (
    <Plate bg={C.chat}>
      {art && <Box {...ART} r={18} bg="#fff" b={C.line} style={{overflow: 'hidden'}}><div style={{filter: blur > 0.01 ? `blur(${7 * blur}px)` : undefined, opacity: 1 - 0.5 * blur}}><PageArt w={ART.w} h={262} /></div></Box>}
      <At x={27} y={362}><MessageCircle size={18} color={C.ind} strokeWidth={2.2} /></At><Txt x={42} y={362} s={16} w={620} c={col(362, C.ink)}>{enc(`${born.filter((b) => t >= b).length} comments`.replace(/^1 comments/, '1 comment').replace(/^0 c/, 'C'), 362, 1)}</Txt>
      {q.map(([f, n, s, w], i) => { const y = 400 + i * 90, p = spring(t, born[i], 300, 20); return t < born[i] ? null : <React.Fragment key={n}>
        <Face n={f} x={30} y={y + 16} d={32 * p} /><Txt x={54} y={y} s={13.4} w={540} c={col(y, C.mute)}>{enc(n, y, i + 2)}</Txt>
        {on(y) ? <Box x={54} y={y + 12} w={w} h={42} r={18} bg="#fff" b="#C9C5FF"><Txt x={14} y={21} s={15.6} w={560} c="#8F88E8">{enc(s, y, i + 9)}</Txt></Box> : <Bubble x={54} y={y + 12} w={w} text={[s]} s={p} />}
      </React.Fragment>; })}
      <Composer />
      <Box x={0} y={0} w={PW} h={122} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Round x={36.5} y={91}><ArrowLeft size={18} color="#3F3D56" strokeWidth={2} /></Round><Box x={66} y={72} w={38} h={38} r={9} bg={C.tile}><At x={19} y={19}><Glyph n="doc" s={22} c={C.ind} /></At></Box><Txt x={114} y={82} s={17} w={620} c={col(82, C.ink)}>{enc('Homepage design', 82, 20)}</Txt><Txt x={114} y={102} s={12.6} c={col(102, C.mute)}>{enc('Website Redesign', 102, 21)}</Txt><Round x={365} y={91}><EllipsisVertical size={19} color="#3F3D56" strokeWidth={2.4} /></Round></Box>
    </Plate>
  );
};

// The task board as it is on the phone: one column, the next one just showing
export const SLOT = {x: 26.5, y: 234, w: 276, h: 132};
export const TASK = {n: 'Finalize homepage copy', p: 'High' as const, d: 'Jan 13', who: 'lucas' as const};
export const BoardPhone: React.FC<{t: number; land: number; date: number}> = ({t, land, date}) => (
  <Plate>
    <Box x={16.5} y={136} w={116} h={34} r={9} bg={C.tile} b={C.line}><At x={22} y={17}><Columns2 size={15} color="#3F3D56" /></At><Txt x={38} y={17} s={14} w={520}>Board</Txt><At x={95} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
    <Box x={301} y={136} w={84} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><ListFilter size={15} color="#3F3D56" /></At><Txt x={36} y={17} s={14} w={520}>Filter</Txt></Box>
    <div style={{position: 'absolute', left: 16.5, top: 184}}><Column i={0} h={620} shift={143 * spring(t, land - 0.16, 240, 22)} count={t >= land ? 3 : 2} /></div>
    <div style={{position: 'absolute', left: 322, top: 184}}><Column i={1} h={620} /></div>
    {t >= land && <div style={{position: 'absolute', left: SLOT.x, top: SLOT.y}}><TaskCard q={TASK} face={0} date={t < date ? 1 : 0.15} /></div>}
    <Header />
  </Plate>
);

// The week as it is on the phone
export const DAY = {x: 121.6, y: 254, w: 184, h: 60};
export const Due: React.FC = () => <><Box x={16} y={25} w={10} h={10} r={5} bg={C.high} /><Txt x={36} y={21} s={15.5} w={640} c="#fff">Homepage copy</Txt><Txt x={36} y={41} s={13} w={500} c="#D9D6FF">Due Wednesday</Txt></>;
export const CalendarPhone: React.FC<{t: number; land: number}> = ({t, land}) => {
  const X = (d: number) => 83 + d * 65.3, on = inv(land - 0.1, land + 0.1, t);
  return (
    <Plate>
      <Box x={16.5} y={134} w={113} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><List size={15} color="#3F3D56" /></At><Txt x={37} y={17} s={14} w={520}>Week</Txt><At x={92} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
      <Box x={318} y={134} w={67} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><ListFilter size={15} color="#3F3D56" /></At><Txt x={36} y={17} s={14} w={520}>All</Txt></Box>
      <At x={25} y={190}><ChevronLeft size={15} color={C.ink} /></At><Txt x={46} y={190} s={15} w={620}>Jan 11 - Jan 17 2027</Txt><At x={212} y={190}><ChevronRight size={15} color={C.ink} /></At>
      <Box x={X(2) - 32.6} y={203} w={65.3} h={669} bg={mix('#FFFFFF', '#F0EDFF', on)} />
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <React.Fragment key={d}><Txt x={X(i)} y={217} s={12.6} c={C.mute} a="center">{d}</Txt><Txt x={X(i)} y={238} s={16} w={620} c={i === 2 ? mix('#3F3D56', '#433CC5', on) : '#3F3D56'} a="center">{11 + i}</Txt></React.Fragment>)}
      {Array.from({length: 9}, (_, r) => <React.Fragment key={r}><Txt x={42} y={352 + r * 57.2} s={12.6} c={C.mute} a="right">{`${String(9 + r).padStart(2, '0')}:00`}</Txt><Box x={52} y={333 + r * 57.2} w={350} h={1} bg="#ECEBF3" /></React.Fragment>)}
      {([[1, 1, 'Sprint', '10:00'], [3, 2, 'Client', '11:00']] as [number, number, string, string][]).map(([d, r, n, h]) => <Box key={n} x={X(d) - 31} y={333 + r * 57.2} w={62} h={46} r={3} bg="#E4E1FF"><Box x={0} y={0} w={4} h={46} bg={C.ind} /><Txt x={10} y={14} s={12.6} w={620}>{n}</Txt><Txt x={10} y={31} s={11.6}>{h}</Txt></Box>)}
      <Box x={0} y={0} w={PW} h={118} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Txt x={201} y={91} s={16.6} w={620} a="center">Calendar</Txt><Round x={365} y={91}><Close size={18} color="#3F3D56" /></Round></Box>
    </Plate>
  );
};
