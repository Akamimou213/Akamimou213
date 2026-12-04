# Drumee C04 "Five tools. Five bills." (9:16 Meta ad, 15.5 s)

The ad's job: stop the scroll on the agency owner's real pain (paying again for every tool and every person), then send them to the
Team US$1 landing page with its own headline and button. Strategy: `../drumee-film/docs/strategy-v2.md`. Grammar: the uploaded
reference (static headline, one hero tile that swaps on the beat, then brand tile → CTA pill → check → logo).

| t (s) | Beat | On screen |
|---|---|---|
| 0 | Hook (frame 0 is a picture) | "Five tools. Five bills." + "Each one charges per person." Files tile, `per seat`, badge `1 bill` |
| 1.1–4.4 | The pile | Chat, Docs, Tasks, Meetings swap in on the beat; each old tile drops into a stack behind; badge `2 → 5 bills` |
| 5.6–6.1 | Stillness | Nothing moves; the music stops |
| 6.1 | The turn (one hit) | The stack folds into one indigo Drumee tile with the mascot; badge `1 bill`; "One price for the whole team." |
| 7.8 | Proof | The tile opens into the real Drumee screen (files + file chat + share); "Talk about the file next to the file." |
| 10.0 | CTA | The card becomes the white pill "Start for $1"; "Pay per plan, not per seat." |
| 11.1 | Click → check | Cursor clicks, the pill becomes a check |
| 11.7–15.5 | End card (3.8 s) | Drumee wordmark, "First month US$1, then US$29/mo.", `December price · ends 31 Dec`, "Start for $1" |

All key content sits in the Reels safe zone (below the top 14 %, above the bottom 35 %, left of the right rail).

## Rebuild
```bash
S=.claude/skills/motion-reel; P=films/drumee-five-bills
export CHROMIUM_PATH=/opt/pw-browsers/chromium PLAYWRIGHT_PATH=$PWD/motion-studio/node_modules/playwright
python3 -I $P/sound.py $P/timeline.json $P/out/music.wav $P/out/sfx.wav
python3 -I $S/scripts/master.py $P/out/audio.wav $P/out/music.wav:1 $P/out/sfx.wav:.8 --duration 15.5
SEGS=4 CAPTIONS=0 bash $S/scripts/render-all.sh $P C04-fivetools en $P/out/audio.wav V=1080x1920
bash $S/scripts/qa.sh $P/out/C04-fivetools-en-nocap-V.mp4 $P/timeline.json
```
**Music (current): ElevenLabs "Warm Reset"** (108 BPM, D major), fitted to picture on the bar grid by `edit_music.py` (true rest at
5.6–6.1 s, its own bars re-used to carry the proof and CTA, its natural ending landing on the last frame). `sound.py` still makes
`sfx.wav`; its `music.wav` is the earlier temporary score.
```bash
python3 -I $P/edit_music.py $P/timeline.json <Warm_Reset.wav> $P/out/music-el.wav
python3 -I $S/scripts/master.py $P/out/audio-el.wav $P/out/music-el.wav:1 $P/out/sfx.wav:.9 --duration 15.5 --ceiling -3
AUDIO_ONLY=1 SEGS=4 CAPTIONS=0 bash $S/scripts/render-all.sh $P C04-fivetools en $P/out/audio-el.wav V=1080x1920
```
The source wav is not committed (keep it with the campaign assets). Prompt: `docs/elevenlabs-music-prompt.md`.

## Real vs ours
- **Verbatim:** headline (plan C04 hook), "Each one charges per person." (plan pain line), every landing-page line, the CTA, the chip, the price.
- **Real assets:** Drumee logos, Geist fonts, hero tile colours sampled from the drumee.com hero video, the landing page's product image.
- **Ours:** the eyebrow in caps, the `per seat` chip and `n bills` counter (they illustrate the plan's pain line; no amount is claimed),
  "Task app" / "Video calls" job names. No competitor names, logos or screens. No member count (decision of 4 Dec 2026).
