# Drumee: "Five tabs. One job."

A 21-second motion ad for Drumee (https://drumee.com/), made with `.claude/skills/motion-reel` (one canvas, a pure
`draw(t)`, headless Chromium, ffmpeg). Strategy, audience, pain point, angle and hook variants are in `docs/brief.md`.

**Pain point:** as a team grows, one job gets cut into five tools, and the thread is lost between them.
**Angle:** we don't sell "all-in-one". We show the job breaking apart and coming back together. From the turn on, the
film is one shape that never cuts, so the form makes the product's argument.

| t (s) | Beat | On screen |
|---|---|---|
| 0.0 | Hook | "One job." over one job card (file + task lines) |
| 0.75 | Scatter | The card bursts into five tool pills: Files, Chat, Tasks, Docs, Meetings. "Five tabs." |
| 1.5–3.5 | Ping-pong | A cursor clicks each tool on the beat; the gap between them widens and the dashed links fade |
| 4.0–7.5 | Pain | "As your team grows, tools pile up and work scatters." The camera pushes in while the pills drift and tilt |
| 7.5–8.0 | Stillness | Music rest |
| 8.0 | Turn (the one hit) | The pills collapse into the Drumee mark; the lavender ground irises open. "Drumee brings it back together." |
| 10.5–12.5 | Proof 1 | The mark becomes a chat message; a click turns it into a task, which gets ticked. "A message becomes a task." |
| 12.5–14.5 | Proof 2 | The task becomes a file with its own chat thread. "Every file has its own chat." |
| 14.5–16.5 | Proof 3 | The five tools come back as one bar. "One plan instead of five." |
| 16.5–21 | End card | Wordmark, H1, the shape becomes "Start free" and rises; cursor click; "Free plan, no credit card", "Self-hosted or EU cloud" |

| File | What |
|---|---|
| `timeline.json` | every time, string, colour, shape state, cursor path and variant (edit here first) |
| `index.html` | the engine: act 1 scatter, act 2 one morphing shape, end card; layout per format |
| `docs/brief.md` | creative strategy + director's brief (G0) |
| `DECISIONS.md` | one-line decisions |
| `captions.srt` | every on-screen line, timed |
| `assets/` | real Drumee logos (SVG), Geist fonts (OFL, from the site), site captures + `ASSETS.md` |

## Rebuild
```bash
S=.claude/skills/motion-reel; P=films/drumee-film
export CHROMIUM_PATH=/opt/pw-browsers/chromium PLAYWRIGHT_PATH=$PWD/motion-studio/node_modules/playwright
python3 -I $S/scripts/music.py $P/timeline.json $P/out/music.wav --key F
python3 -I $S/scripts/cues.py $P/timeline.json $P/out/cues.json en && node $S/scripts/sfx.mjs $P/out/cues.json $P/out/sfx.wav
python3 -I $S/scripts/master.py $P/out/audio.wav $P/out/music.wav:1 $P/out/sfx.wav:.85 --duration 21
SEGS=1 bash $S/scripts/render-all.sh $P drumee en $P/out/audio.wav                 # V 9:16, S 1:1, L 16:9
VARIANT=B SEGS=1 bash $S/scripts/render-all.sh $P drumee en $P/out/audio.wav V=1080x1920   # hook test
VARIANT=C SEGS=1 bash $S/scripts/render-all.sh $P drumee en $P/out/audio.wav V=1080x1920   # $1 offer CTA (until 31 Dec 2026)
bash $S/scripts/qa.sh $P/out/drumee-en-V.mp4 $P/timeline.json
```

## Real vs written
- **Verbatim from drumee.com** (captured 2026-12-03, sources in `timeline.json` → `sources`): the five tool names, the
  pain, turn and proof lines, the H1, "Start free", the two chips, the logos, the fonts and the colours. Variant C's
  offer copy comes from the site's popup.
- **Ours:** "One job." / "Five tabs." (variant B: "Files here." / "Chat there."), and the drawn states. The chat, task
  and file cards are skeleton lines with no invented messages, names or numbers.
- **Not used:** the site's stats and testimonials, and customer logos. Reasons are in `docs/brief.md`.
