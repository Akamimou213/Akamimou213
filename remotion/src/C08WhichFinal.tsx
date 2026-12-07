// C08 "Which one is final?" 9:16, 8 s seamless loop. Port of films/drumee-version-loop-v3 (Iris round 2).
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { AppCard, clamp, FileRow, FolderGlyph, Ground, Headline, HiLine, Logo, P, PriceLine, spring, StickyCTA, Text, useFonts, W, X0, X1 } from './kit';

// editable in Studio's props panel
export const c08Schema = z.object({
  headline1: z.string(),
  headline2: z.string(),
  highlight: z.string(),
  workspace: z.string(),
  files: z.array(z.string()).min(1),
  tag: z.string(),
  answer1: z.string(),
  answer2: z.string(),
  answer2Highlight: z.string(),
  ctaLabel: z.string(),
  priceLine: z.string(),
});
export const c08Defaults: z.infer<typeof c08Schema> = {
  headline1: 'Which one',
  headline2: 'is final?',
  highlight: 'final?',
  workspace: 'Harbor Coffee',
  files: ['Proposal_v2_final.docx', 'Proposal_FINAL(1).docx', 'Proposal_USE-THIS.docx'],
  tag: 'final?',
  answer1: 'Co-edit Word files in the browser.',
  answer2: 'One version for the team.',
  answer2Highlight: 'One version',
  ctaLabel: 'Start for US$1 · up to 10 people',
  priceLine: 'Then US$29/month for up to 10 people',
};

const BPM = 120, BEAT = 60 / BPM, STEPS = 16, DUR = 8;
const CARD = { x: X0 - 8, y: 566, w: X1 - X0 + 16, h: 392, r: 34, head: 112 };
const PITCH = 92, ROW_H = 74;
const HOLD = (k: number) => (((k % 4) + 4) % 4) === 3;          // beat 4 of each bar is a hold
// list offset: one spring per step, three steps per bar; off(DUR) = off(0) + 12 so the loop is seamless
const off = (t: number) => { let s = -3; for (let k = -4; k < STEPS; k++) if (!HOLD(k)) s += spring(t - k * BEAT, 150, 20); return s; };

export const C08WhichFinal: React.FC<z.infer<typeof c08Schema>> = (p) => {
  useFonts();
  const frame = useCurrentFrame(), { fps } = useVideoConfig();
  const t = ((frame / fps) % DUR + DUR) % DUR;

  const { x, y, w, h, r, head } = CARD;
  const by = y + head + 2, bh = h - head - 2, cy = by + bh / 2;   // list body (card-local below)
  const o = off(t), first = Math.floor(o) - 3, lx = 22, lw = w - 44;
  const rows = [];
  for (let i = first; i <= first + 7; i++) {
    const d = i - o, ry = cy + d * PITCH, ad = Math.abs(d);
    if (ry < by - ROW_H || ry > by + bh + ROW_H) continue;
    const name = p.files[((i % p.files.length) + p.files.length) % p.files.length];
    const f = clamp(1 - ad * 1.4), a = clamp(1 - Math.pow(ad / 2.4, 3));
    rows.push(
      <div key={i} style={{ position: 'absolute', inset: 0, opacity: a }}>
        <FileRow x={lx} y={ry - y} w={lw} name={name} f={f} tag={p.tag} h={ROW_H} divider={f <= 0} />
      </div>,
    );
  }

  const px = 128;
  return (
    <AbsoluteFill style={{ background: P.ground }}>
      <Ground t={t} dur={DUR} />

      {/* the Files card: header + a treadmill of copies, one step per beat */}
      <AppCard x={x} y={y} w={w} h={h} r={r}>
        <FolderGlyph x={30} y={26} />
        <Text x={110} y={57} px={32} wt={700} ls={-.01}>{p.workspace}</Text>
        {[0, 1, 2].map(k => <div key={k} style={{ position: 'absolute', left: w - 46 - 2.6, top: 46 + k * 10 - 2.6, width: 5.2, height: 5.2, borderRadius: 3, background: P.grey }} />)}
        <div style={{ position: 'absolute', left: 0, top: head, width: w, height: 2, background: P.line }} />
        <div style={{ position: 'absolute', left: 0, top: head + 2, width: w, height: bh, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, top: -(head + 2), width: w, height: h }}>{rows}</div>
        </div>
      </AppCard>

      {/* static block: headline, answer, CTA block (lockup, sticky CTA, price) */}
      <Headline lines={[p.headline1, p.headline2]} hi={p.highlight} y={332} px={px} />
      <Text x={X0} y={1030} px={36} wt={500} col={P.ink2}>{p.answer1}</Text>
      <HiLine s={p.answer2} hi={p.answer2Highlight} x={X0} y={1088} px={50} wt={700} ls={-.03} />
      <Logo cx={W / 2} y={1210} T={72} />
      <StickyCTA label={p.ctaLabel} />
      <PriceLine text={p.priceLine} y={1448} />

      <Audio src={staticFile('c08-audio.wav')} />
    </AbsoluteFill>
  );
};
