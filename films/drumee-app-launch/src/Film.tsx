import React from 'react';
import {FONT} from './Fonts';
import {blinkAt, Hop, hops, Mascot} from './lib/mascot';
import {clamp, E, inv, lerp, spring, track, tw} from './lib/motion';
import {Line, say} from './lib/type';
import {DROP, H, W} from './lib/cues';
import {Hook} from './scenes/hook';
import {Field, field1, field2, HIT2, Meet, OUT1, VIOLET} from './scenes/reveal';
import {Board, CalendarScene, FileCard, JOINAT, People, PhoneA, PhoneB, PhoneC, Price, rigA, rigB, rigC, SLAM} from './scenes/body';
import {Trust} from './scenes/secure';
import {End, LAND, LOGO} from './scenes/end';
import {Phone, project} from './ui/phone';
import {FILE, JOIN, Person} from './ui/screens';

const at = (g: ReturnType<typeof rigA>, x: number, y: number) => { const [a, b] = project(g, x, y); return {x: a, y: b}; };
const MARK = {w: 47.7 * LOGO.k, x: LOGO.x + 23.85 * LOGO.k, y: LOGO.y + 39.1 * LOGO.k};

// Everything the mascot does. It causes each change; it never just decorates one.
const top = (t: number) => { const g = rigA(t); return {x: g.x, y: g.y - 436 * g.s - 14 * g.s}; };
const CHAIN: Hop[] = [
  {t: 0, d: 0, x: 960, y: -260, w: 470, arc: 0},
  {t: DROP, d: 0.36, x: 960, y: 640, w: 470, arc: 0, hit: 0.46, e: (u) => u * u},                        // lands on the mess
  {t: 9.34, d: 0.34, x: 960, y: 610, w: 450, arc: 90, hit: 0.24},                                        // 'Drumee'
  {t: 10.2, d: 0.4, x: 960, y: 372, w: 268, arc: 120, hit: 0.24},                                        // sits on the position line
  {t: 11.12, d: 0.3, x: 960, y: 372, w: 268, arc: 70, hit: 0.2},                                         // 'client'
  {t: 12.42, d: 0.56, x: 960, y: 640, w: 118, arc: 0, hit: 0.12, e: E.inOutQuint},                       // becomes the app's opening screen
  {t: 13.0, d: 0.42, ...top(13), w: 150, arc: 120, hit: 0.26},                                           // jumps onto the phone
  {t: 13.88, d: 0.3, ...top(13.9), w: 150, arc: 60, hit: 0.2},
  {t: 14.56, d: 0.28, ...top(14.6), w: 150, arc: 60, hit: 0.24},                                         // 'one place'
  {t: 16.52, d: 0.46, ...at(rigA(16.52), FILE.x + 80, FILE.y + 34), w: 132, arc: 330, hit: 0.34},        // opens the file
  {t: 17.3, d: 0.5, x: 590, y: 338, w: 134, arc: 210, hit: 0.24},                                        // sits on the file
  {t: 20.5, d: 0.6, x: 872, y: 384, w: 150, arc: 130, hit: 0.24},
  {t: 21.82, d: 0.22, x: 872, y: 384, w: 150, arc: 16, hit: 0.24},                                          // 'too'
  {t: 23.36, d: 0.5, ...at(rigA(23.36), 300, 306), w: 150, arc: 420, hit: 0.3},                          // holds the message
  {t: 24.02, d: 0.3, ...at(rigA(24.02), 236, 482), w: 128, arc: 130, hit: 0.32},                         // 'Turn into a task'
  {t: 25.08, d: 0.62, x: 1570, y: 266, w: 136, arc: 280, hit: 0.24},                                     // rides over to the board
  {t: 25.84, d: 0.4, x: 1560, y: 322, w: 140, arc: 70, hit: 0.18},
  {t: 27.32, d: 0.5, x: 1556, y: 272, w: 146, arc: 160, hit: 0.24},                                      // on the calendar
  {t: 28.34, d: 0.52, x: 838, y: 512, w: 150, arc: 190, hit: 0.24},                                      // listens beside the words
  {t: JOINAT, d: 0.56, ...at(rigB(JOINAT), JOIN.x + 96, JOIN.y + 8), w: 140, arc: 300, hit: 0.34},       // 'Join meeting'
  {t: 30.42, d: 0.42, x: 1400, y: 552 - 450 * 1.08, w: 132, arc: 120, hit: 0.22},
  {t: 31.62, d: 0.5, x: 1626, y: 262, w: 140, arc: 150, hit: 0.22},
  {t: 32.98, d: 0.5, x: 1684, y: 968, w: 132, arc: 260, hit: 0.2},
  {t: SLAM, d: 0.62, x: 960, y: 362, w: 250, arc: 400, hit: 0.44},                                       // one landing, sixty seats gone
  {t: 35.44, d: 0.24, x: 960, y: 748, w: 190, arc: 0, hit: 0.42, e: (u) => u * u},
  {t: 35.98, d: 0.44, x: 1180, y: 241, w: 176, arc: 170, hit: 0.2},                                      // sits on the price
  {t: 38.78, d: 0.3, x: 1180, y: 241, w: 176, arc: 50, hit: 0.2},                                        // 'the same'
  {t: HIT2, d: 0.5, x: 960, y: 520, w: 330, arc: 240, hit: 0.42},
  {t: 41.06, d: 0.34, x: 960, y: 500, w: 310, arc: 60, hit: 0.2},                                        // 'trust'
  {t: 43.0, d: 0.32, x: 960, y: 500, w: 310, arc: 70, hit: 0.3},                                         // the lock closes
  {t: 44.2, d: 0.6, ...at(rigC(44.2), 300, 582), w: 124, arc: 130, hit: 0.3},                            // the violet field lands with it, as a tick
  {t: 44.92, d: 0.36, ...at(rigC(44.92), 300, 636), w: 124, arc: 110, hit: 0.3},                         // who gets in
  {t: 45.98, d: 0.46, ...at(rigC(45.98), 300, 192), w: 124, arc: 200, hit: 0.3},                         // what they can do
  {t: 47.62, d: 0.5, ...at(rigC(47.62), 300, 762), w: 124, arc: 200, hit: 0.3},                          // when it ends
  {t: 49.5, d: 0.6, x: 960, y: 716, w: 230, arc: 150, hit: 0.26},
  {t: LAND, d: 0.5, x: MARK.x, y: MARK.y, w: MARK.w, arc: 74, hit: 0.2},                                // becomes the logo
];
const LOOK: [number, number, number][] = [[0, 0, 0.3], [8.9, 0, 0.9], [10.3, 0.2, 0.9], [11.9, 0, 0], [12.95, 0.9, 0.4], [13.4, -1, 0.4], [14, 0, 0.9], [15, 0.5, 0.9], [16.0, 0.6, 1], [17.0, 1, 0.7], [19.0, 0.8, 0.6], [20.1, 0.9, -0.4], [21.4, 1, -0.6], [22.8, 0.2, 0.9], [23.5, -0.4, 0.9], [24.4, 1, 0], [25.3, -1, 0.9], [26.7, -0.4, 1], [27.5, -0.7, 0.9], [28.1, -0.9, 0.3], [29.0, 1, 0.3], [29.7, 0, 0.8], [31.2, -0.7, 0.8], [32.6, -0.9, 0.1], [33.4, -0.9, -0.7], [34.6, 0, 1], [36.2, -0.4, 1], [37.1, 0.7, 1], [38.9, -0.2, 0.9], [40.2, 0, 0.9], [42.3, 0, 1], [43.9, -0.3, 0.6], [45, 0.6, -0.4], [46, 0.5, 0.6], [47.7, 0.4, 0.8], [49.3, 0, -0.8], [50.6, -0.8, 0], [51.2, 0, 0]];

const Actor: React.FC<{t: number}> = ({t}) => {
  if (t < DROP - 0.4 || t > LAND + 0.62) return null;
  const p = hops(t, CHAIN), lx = track(t, LOOK.map((k) => [k[0], k[1]]), 260, 26), ly = track(t, LOOK.map((k) => [k[0], k[2]]), 260, 26);
  const g = rigA(t); let {x, y} = p;
  if (t >= 13.0 && t < 16.06) { y += top(t).y - top(13).y; x += top(t).x - 960; }                        // stands on a phone that moves
  const violet = (t >= DROP && t < 12.62) || (t >= HIT2 && t < 43.9) ? 1 : 0, outline = t < 13 ? 1 - inv(12.44, 12.62, t) : violet * (1 - inv(43.62, 43.9, t));
  void g;
  const fl = inv(LAND + 0.06, LAND + 0.34, t);
  return <Mascot {...p} x={x} y={y} look={[lx * (1 - fl), ly * (1 - fl)]} blink={blinkAt(t, [9.7, 10.7, 13.3, 15.3, 18.3, 19.5, 21.6, 22.2, 26.1, 28.9, 30.9, 33.2, 36.9, 38.3, 39.3, 41.7, 42.6, 46.8, 48.6, 50.2])} outline={outline} flat={fl} shadow={t > 49 ? 0 : 0.75 * (1 - p.air) * (t < 12.6 && t > DROP ? 0.5 : 1)} opacity={1 - inv(LAND + 0.4, LAND + 0.56, t)} />;
};

// words that fly into the phone and turn into messages
const FlyIn: React.FC<{t: number; words: string; times: number[]; x: number; y: number; to: [number, number]; go: number; who: ('julie' | 'lucas' | 'brenda')[]}> = ({t, words, times, x, y, to, go, who}) => {
  const u = E.inCubic(inv(go, go + 0.24, t)); if (u >= 1) return null;
  return <div style={{position: 'absolute', left: lerp(x, to[0], u), top: lerp(y, to[1], u) - 70 * Math.sin(Math.PI * u), transform: `scale(${lerp(1, 0.2, u)})`, opacity: 1 - inv(0.75, 1, u)}}><Line t={t} words={say(words, times)} size={124} x={0} y={0} />{who.map((n, i) => { const q = spring(t, times[1] + 0.06 + i * 0.1, 260, 18); return <div key={n} style={{position: 'absolute', left: (i - (who.length - 1) / 2) * 196 - 88, top: 96, width: 176, height: 176, transform: `scale(${q})`, borderRadius: 46, boxShadow: '0 18px 40px rgba(44,34,130,.2)'}}><Person n={n} name="" w={176} h={176} r={46} label={0} /></div>; })}</div>;
};

export const Film: React.FC<{t: number; sound?: boolean}> = ({t}) => {
  const g = rigA(t), f1 = field1(t, g), f2 = field2(t, rigC(t));
  const sh = t > DROP ? 16 * Math.exp(-9 * (t - DROP)) * Math.sin(70 * (t - DROP)) : 0, sh2 = t > SLAM ? 10 * Math.exp(-10 * (t - SLAM)) * Math.sin(70 * (t - SLAM)) : 0;
  const drop = clamp(inv(DROP - 0.4, DROP, t)) * (t < DROP ? 1 : 0);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden', background: 'linear-gradient(180deg,#F7F6FF 0%,#E7E4FF 100%)', fontFamily: FONT, WebkitFontSmoothing: 'antialiased'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${sh + sh2}px)`}}>
        <Hook t={t} />
        {drop > 0 && <div style={{position: 'absolute', left: 960 - 300 * drop, top: 640 - 34 * drop, width: 600 * drop, height: 68 * drop, borderRadius: '50%', background: 'rgba(38,28,120,.42)', filter: 'blur(16px)', opacity: drop}} />}
        {f1 && t < OUT1[0] && <Field t={t} t0={DROP} at={[960, 600]} rect={f1}><Meet t={t} rect={f1} /></Field>}
        {f1 && t >= OUT1[0] && <Phone g={{...g, w: f1.w, h: f1.h, r: f1.r}} raw bg="#5950FF"><div style={{position: 'absolute', inset: 0, background: VIOLET}}><Meet t={t} rect={f1} /></div></Phone>}
        <PhoneA t={t} />
        <FlyIn t={t} words="Your team" times={[12.42, 12.64]} x={1556} y={430} who={['julie', 'lucas']} to={project(rigA(14), 250, 220).slice(0, 2) as [number, number]} go={13.66} />
        <FlyIn t={t} words="Your clients" times={[13.12, 13.42]} x={364} y={430} who={['brenda']} to={project(rigA(14), 180, 345).slice(0, 2) as [number, number]} go={13.8} />
        <Line t={t} words={say('Together', [14.06])} size={118} x={366} y={540} out={15.66} outDir={[-1, 0]} />
        <Line t={t} words={say('in one place', [14.34, 14.54, 14.86])} size={118} x={1546} y={540} out={15.66} outDir={[-1, 0]} />
        <Line t={t} words={say('Open a file', [16.14, 16.4, 16.5])} size={136} x={112} y={134} align="left" out={16.94} />
        <FileCard t={t} />
        <Line t={t} words={say('See the whole conversation', [17.2, 17.28, 17.34, 17.5])} size={113} x={112} y={130} align="left" out={19.86} />
        <Line t={t} words={say('Your email comes', [20.58, 20.78, 21.08])} size={132} x={112} y={186} align="left" out={22.3} />
        <Line t={t} words={say('in here too', [21.28, 21.4, 21.76])} size={132} x={112} y={336} align="left" out={22.34} />
        <Line t={t} words={say('Any message', [23.0, 23.34])} size={126} x={1010} y={452} align="left" out={24.52} od={0.2} outDir={[-1, 0]} />
        <Line t={t} words={say('becomes a task', [23.76, 24.04, 24.3])} size={126} x={1010} y={598} align="left" out={24.56} od={0.2} outDir={[-1, 0]} />
        <Board t={t} />
        <Line t={t} words={say("Everyone knows who's on it", [24.94, 25.2, 25.46, 25.7, 25.86])} size={126} x={890} y={98} out={26.26} outDir={[-1, 0]} />
        <CalendarScene t={t} />
        <Line t={t} words={say("and when it's due", [26.34, 26.48, 26.6, 26.84])} size={126} x={930} y={112} out={27.9} outDir={[-1, 0]} />
        <PhoneB t={t} />
        <Line t={t} words={say('When you', [28.22, 28.42])} size={132} x={112} y={460} align="left" out={29.1} od={0.2} />
        <Line t={t} words={say('need to talk', [28.54, 28.68, 28.84])} size={132} x={112} y={610} align="left" out={29.13} od={0.2} />
        <Line t={t} words={say('start the meeting', [29.36, 29.56, 29.7])} size={110} x={112} y={460} align="left" out={30.96} od={0.2} />
        <Line t={t} words={say('from the same chat', [30.02, 30.2, 30.44, 30.64])} size={110} x={112} y={590} align="left" out={30.98} od={0.2} />
        <Price t={t} />
        <People t={t} />
        <PhoneC t={t} />
        {f2 && <Field t={t} t0={HIT2} at={[960, 500]} rect={f2}><Trust t={t} rect={f2} /></Field>}
        <Line t={t} words={say('You decide', [44.06, 44.34])} size={146} x={112} y={458} align="left" out={48.86} />
        <Line t={t} words={say('who gets in', [44.8, 45.02, 45.2])} size={104} x={112} y={604} align="left" out={45.52} od={0.2} outDir={[0, 0.6]} />
        <Line t={t} words={say('what they can do', [45.76, 45.92, 46.06, 46.22])} size={104} x={112} y={604} align="left" out={46.74} od={0.2} outDir={[0, 0.6]} />
        <Line t={t} words={say('when access ends', [47.06, 47.46, 48.0])} size={104} x={112} y={604} align="left" out={48.9} />
        <End t={t} />
        <Actor t={t} />
      </div>
    </div>
  );
};
void spring; void tw;
