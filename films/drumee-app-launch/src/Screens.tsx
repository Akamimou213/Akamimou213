import React from 'react';
import {FONT} from './Fonts';
import {Phone} from './ui/phone';
import {ChatIntro, ChatMeet, ChatTask, Files, Inbox, Meeting, Share} from './ui/screens';
import {TabBar} from './ui/kit';
// Every rebuilt screen side by side, to compare with the App Store pictures.
export const Screens: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#EDEBFF', fontFamily: FONT}}>
    {[<><Files t={9} /><TabBar t={9} keys={[[0, 0]]} /></>, <><ChatIntro t={9} mine={0} theirs={1} third={2} /><TabBar t={9} keys={[[0, 1]]} /></>, <ChatTask t={1.5} hold={1} pick={9} gone={0} />, <ChatMeet t={9} born={1} tap={99} />, <Inbox />, <Meeting t={9} born={0} />, <Share t={9} email={0} restrict={0} dl={0} chat={0} exp={0} />, <Share t={0} email={9} restrict={9} dl={9} chat={9} exp={9} />].map((s, i) => (
      <Phone key={i} g={{x: 460 + (i % 4) * 890, y: 490 + Math.floor(i / 4) * 980, s: 1.06}}>{s}</Phone>
    ))}
  </div>
);
