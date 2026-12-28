import React from 'react';
import {ArrowLeft, Calendar as CalI, ChevronDown, ChevronLeft, ChevronRight, Columns2, EllipsisVertical, List, ListFilter, Lock, MessageCircle, Plus, Search, UserPlus, X as Close} from 'lucide-react';
import {hash, mix} from '../lib/motion';
import {At, Box, C, Composer, Face, Glyph, Header, PH, PW, Round, Status, TabBar, Txt} from '../ui/kit';
import {Bubble, Column, PageArt, TaskCard} from '../ui/screens';

const Plate: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#fff'}) => <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, background: bg, overflow: 'hidden'}}>{children}</div>;
type F = 'julie' | 'lucas' | 'brenda' | 'AR';
export const TEAM: [string, string, F | null][] = [['Julie Tran', 'Admin', 'julie'], ['Lucas Zoe', 'Editor', 'lucas'], ['Aaron', 'Editor', null], ['Alex R', 'Editor', null], ['Alice Martin', 'Editor', null]];
export const NEW: string[] = ['Bob Le', 'Mina Ho', 'Kim Vo', 'Minh Tran', 'Sara Bell', 'Tom Reed', 'Nora Lind', 'Omar Haddad', 'Eva Rossi', 'Paul Roy', 'Lena Koch'];
const TINT = ['#6E68CF', '#4F8FBF', '#8A6FC7', '#5B9C86', '#C07A5B', '#7A7F99'];
const Ava: React.FC<{name: string; f: F | null; x: number; y: number; d: number; i: number; grey?: boolean}> = ({name, f, x, y, d, i, grey}) => f && f !== 'AR' ? <Face n={f} x={x} y={y} d={d} /> : <Box x={x - d / 2} y={y - d / 2} w={d} h={d} r={d / 2} bg={grey ? '#8E8CA8' : TINT[i % TINT.length]}><Txt x={d / 2} y={d / 2} s={d * 0.38} w={600} c="#fff" a="center">{name.split(' ').map((q) => q[0]).join('')}</Txt></Box>;

// The team before Drumee: a plain list with no brand on it, so nobody thinks Drumee is the one charging per seat.
export const TeamPlain: React.FC<{joined: number; scroll?: number}> = ({joined, scroll = 0}) => {
  const rows = [...TEAM.map(([n, , f]) => [n, f, 0] as const), ...NEW.slice(0, joined).map((n) => [n, null, 1] as const)].reverse();
  return (
    <Plate bg="#F6F6F8">
      <div style={{position: 'absolute', left: 0, top: -scroll}}>
        {rows.map(([n, f, fresh], i) => (
          <Box key={n} x={14} y={196 + i * 74} w={374} h={66} r={16} bg={fresh ? '#17142F' : '#fff'} sh="0 1px 3px rgba(20,16,50,.06)">
            <Ava name={n} f={f} x={38} y={33} d={42} i={i} grey />
            <Txt x={70} y={33} s={17} w={600} c={fresh ? '#fff' : C.ink}>{n}</Txt>
            {fresh ? <Txt x={356} y={33} s={14.5} w={560} c="#C9C7DC" a="right">Joined</Txt> : <Txt x={356} y={33} s={14.5} c="#8E8CA8" a="right">Team</Txt>}
          </Box>
        ))}
      </div>
      <Box x={0} y={0} w={PW} h={184} bg="#F6F6F8"><Status /><Txt x={18} y={104} s={30} w={680}>Your team</Txt><Txt x={18} y={142} s={16} c="#6F6D88">{5 + joined} people</Txt><Box x={340} y={84} w={44} h={44} r={22} bg="#17142F"><At x={22} y={22}><UserPlus size={20} color="#fff" strokeWidth={2.2} /></At></Box></Box>
    </Plate>
  );
};

// The same team, now in Drumee
export const Members: React.FC<{joined: number}> = ({joined}) => {
  const rows = [...TEAM.map(([n, r, f]) => [n, r, f, 0] as const), ...NEW.slice(0, joined).map((n) => [n, 'Editor', null, 1] as const)].reverse();
  return (
    <Plate>
      <Txt x={18} y={152} s={17} w={620}>Members</Txt><Box x={98} y={140} w={42} h={24} r={12} bg={C.lav}><Txt x={21} y={12} s={13.5} w={620} c={C.ind} a="center">{5 + joined}</Txt></Box>
      <Box x={276} y={134} w={110} h={36} r={18} bg={C.ind}><At x={22} y={18}><UserPlus size={16} color="#fff" strokeWidth={2.2} /></At><Txt x={38} y={18} s={14.5} w={600} c="#fff">Invite</Txt></Box>
      {rows.map(([n, r, f, fresh], i) => (
        <Box key={n} x={14} y={186 + i * 68} w={374} h={62} r={14} bg={fresh ? C.lav : '#fff'} b={fresh ? '#C9C5FF' : C.line}>
          <Ava name={n} f={f} x={34} y={31} d={40} i={i} /><Txt x={64} y={31} s={16.5} w={600}>{n}</Txt>
          <Box x={288} y={16} w={72} h={30} r={15} bg={fresh ? '#fff' : C.tile}><Txt x={36} y={15} s={13} w={520} c={fresh ? C.ind : C.mute} a="center">{r}</Txt></Box>
        </Box>
      ))}
      <Header sub="Internal" /><TabBar t={9} keys={[[0, 4]]} />
    </Plate>
  );
};

// The phone in the scattered scene stays empty: every piece of the project lies outside it, in its own app
export const HomeApps: React.FC = () => <Plate bg="linear-gradient(180deg,#F1F1F6,#D9D9E3)"><Status /></Plate>;

const CODE = 'x7#Q9%f2&Kd8@Zw4$Lm6?Rt3!Vb5';
const enc = (s: string, on: boolean, k: number) => on ? [...s].map((c, i) => c === ' ' ? ' ' : CODE[Math.floor(hash(k * 31 + i * 7) * CODE.length)]).join('') : s;
// A file with its own conversation, on one mobile screen
export const FileThread: React.FC<{locked?: boolean}> = ({locked = false}) => {
  const q: [F, string, string[], number][] = [['brenda', 'Brenda Lucy', ['Can we make the logo bigger?'], 246], ['lucas', 'Lucas Zoe', ['Sure, new version by noon'], 228], ['julie', 'Julie Tran', ['Done, have a look now'], 200]];
  const ink = locked ? '#8F88E8' : undefined;
  return (
    <Plate bg={C.chat}>
      <Box x={14} y={134} w={374} h={202} r={18} bg="#fff" b={C.line} style={{overflow: 'hidden'}}><div style={{filter: locked ? 'blur(7px)' : undefined, opacity: locked ? 0.5 : 1}}><PageArt w={374} h={262} /></div></Box>
      <At x={27} y={362}><MessageCircle size={18} color={C.ind} strokeWidth={2.2} /></At><Txt x={42} y={362} s={16} w={620} c={ink}>{enc('3 comments', locked, 1)}</Txt>
      {q.map(([f, n, s, w], i) => <React.Fragment key={n}>
        <Face n={f} x={30} y={416 + i * 90} d={32} /><Txt x={54} y={400 + i * 90} s={13.4} w={540} c={ink ?? C.mute}>{enc(n, locked, i + 2)}</Txt>
        {locked ? <Box x={54} y={412 + i * 90} w={w} h={42} r={18} bg="#fff" b="#C9C5FF"><Txt x={14} y={21} s={15.6} w={560} c="#8F88E8">{enc(s[0], true, i + 9)}</Txt></Box> : <Bubble x={54} y={412 + i * 90} w={w} text={s} />}
      </React.Fragment>)}
      <Composer />
      <Box x={0} y={0} w={PW} h={122} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Round x={36.5} y={91}><ArrowLeft size={18} color="#3F3D56" strokeWidth={2} /></Round><Box x={66} y={72} w={38} h={38} r={9} bg={C.tile}><At x={19} y={19}><Glyph n="doc" s={22} c={C.ind} /></At></Box><Txt x={114} y={82} s={17} w={620} c={ink}>{enc('Homepage design', locked, 20)}</Txt><Txt x={114} y={102} s={12.6} c={ink ?? C.mute}>{enc('Website Redesign', locked, 21)}</Txt><Round x={365} y={91}><EllipsisVertical size={19} color="#3F3D56" strokeWidth={2.4} /></Round></Box>
      {locked && <Box x={71} y={340} w={260} h={260} r={60} bg={C.vio} sh="0 26px 60px rgba(60,50,190,.38)"><At x={130} y={108}><Lock size={104} color="#fff" strokeWidth={2.3} /></At><Txt x={130} y={208} s={30} w={640} c="#fff" a="center">Encrypted</Txt></Box>}
    </Plate>
  );
};

// The task board as it is on the phone: one column, the next one just showing
export const BoardPhone: React.FC<{pop?: boolean}> = ({pop}) => (
  <Plate>
    <Box x={16.5} y={136} w={116} h={34} r={9} bg={C.tile} b={C.line}><At x={22} y={17}><Columns2 size={15} color="#3F3D56" /></At><Txt x={38} y={17} s={14} w={520}>Board</Txt><At x={95} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
    <Box x={301} y={136} w={84} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><ListFilter size={15} color="#3F3D56" /></At><Txt x={36} y={17} s={14} w={520}>Filter</Txt></Box>
    <div style={{position: 'absolute', left: 16.5, top: 184}}><Column i={0} h={620} shift={143} count={3} /></div>
    <div style={{position: 'absolute', left: 322, top: 184}}><Column i={1} h={620} /></div>
    <div style={{position: 'absolute', left: 26.5, top: 234, borderRadius: 14, boxShadow: '0 12px 30px rgba(44,34,130,.22)', width: 276, height: 132}}><TaskCard q={{n: 'Finalize homepage copy', p: 'High', d: 'Jan 13', who: 'lucas'}} face={pop ? 0 : 1} />{pop && <Face n="lucas" x={238} y={96} d={64} ring={C.vio} />}</div>
    <Header /><TabBar t={9} keys={[[0, 2]]} />
  </Plate>
);

// The week as it is on the phone
export const CalendarPhone: React.FC = () => {
  const X = (d: number) => 83 + d * 65.3;
  return (
    <Plate>
      <Box x={16.5} y={134} w={113} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><List size={15} color="#3F3D56" /></At><Txt x={37} y={17} s={14} w={520}>Week</Txt><At x={92} y={17}><ChevronDown size={13} color={C.ink} /></At></Box>
      <Box x={318} y={134} w={67} h={34} r={9} bg={C.tile} b={C.line}><At x={21} y={17}><ListFilter size={15} color="#3F3D56" /></At><Txt x={36} y={17} s={14} w={520}>All</Txt></Box>
      <At x={25} y={190}><ChevronLeft size={15} color={C.ink} /></At><Txt x={46} y={190} s={15} w={620}>Jan 11 - Jan 17 2027</Txt><At x={212} y={190}><ChevronRight size={15} color={C.ink} /></At>
      <Box x={X(2) - 32.6} y={203} w={65.3} h={669} bg="#F3F1FF" />
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <React.Fragment key={d}><Txt x={X(i)} y={217} s={12.6} c={C.mute} a="center">{d}</Txt><Txt x={X(i)} y={238} s={16} w={620} c={i === 2 ? C.ind : '#3F3D56'} a="center">{11 + i}</Txt></React.Fragment>)}
      {Array.from({length: 9}, (_, r) => <React.Fragment key={r}><Txt x={42} y={352 + r * 57.2} s={12.6} c={C.mute} a="right">{`${String(9 + r).padStart(2, '0')}:00`}</Txt><Box x={52} y={333 + r * 57.2} w={350} h={1} bg="#ECEBF3" /></React.Fragment>)}
      {([[1, 1, 'Sprint', '10:00'], [3, 2, 'Client', '11:00']] as [number, number, string, string][]).map(([d, r, n, h]) => <Box key={n} x={X(d) - 31} y={333 + r * 57.2} w={62} h={46} r={3} bg="#E4E1FF"><Box x={0} y={0} w={4} h={46} bg={C.ind} /><Txt x={10} y={14} s={12.6} w={620}>{n}</Txt><Txt x={10} y={31} s={11.6}>{h}</Txt></Box>)}
      <Box x={X(2) - 92} y={254} w={184} h={60} r={16} bg={C.vio} sh="0 14px 30px rgba(60,50,190,.34)"><Box x={16} y={25} w={10} h={10} r={5} bg={C.high} /><Txt x={36} y={21} s={15.5} w={640} c="#fff">Homepage copy</Txt><Txt x={36} y={41} s={13} w={500} c="#D9D6FF">Due Wednesday</Txt></Box>
      <Box x={327.5} y={760} w={55} h={55} r={27.5} bg={C.ind}><At x={27.5} y={27.5}><Plus size={23} color="#fff" /></At></Box>
      <Box x={0} y={0} w={PW} h={118} bg="#fff" style={{boxShadow: `inset 0 -1px 0 ${C.line}`}}><Status /><Txt x={201} y={91} s={16.6} w={620} a="center">Calendar</Txt><Round x={365} y={91}><Close size={18} color="#3F3D56" /></Round></Box>
    </Plate>
  );
};
export {CalI, Search, mix};
