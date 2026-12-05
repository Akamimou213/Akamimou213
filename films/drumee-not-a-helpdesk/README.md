# C12 "Not a help desk" (9:16, 24.2 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. It uses the "X, not Y" line pattern from long-running category ads (`docs/motion-reference-dec.md`) on C09's owner insight. Each beat lands the owner's real job big, then the chore under it is struck out with a violet marker, over the real Drumee screen that makes the swap true.

**Look:** lilac dotted paper, ink type, one hand-drawn violet marker stroke, and a deep-indigo end card. It differs from C09, C10 and C11. The music is the user's ElevenLabs "Late Afternoon Loop" (lo-fi, 90.7 BPM).

| Time | Real job / ~~chore~~ | Screen |
|---|---|---|
| 0–3.55 | You started a business. ~~a help desk.~~ | Five notifications pile onto the chat; the strike sweeps them away |
| 3.55 | Clients. ~~file hunts~~ | Real files grid; one file outlined (found) |
| 6.25 | Projects. ~~reply chains~~ | Real chat: message outlined → native task card |
| 8.7 | Share work. ~~your inbox~~ | Real share card: Password, then Link expires |
| 10.95 | Onboard people. ~~paperwork~~ | Real doc + "Mia joined Lumen Studio" |
| 13.2 | Pay for the team. ~~per seat~~ | Native Team card: $29/mo, "One price for the team, not per seat" (outlined on "per seat") |
| 16.05 | Wordmark, then the landing page H1 "Run your team's client work in one workspace.", offer; the wordmark glides down to sit on one line with the CTA | |

**Claims:** no AI, no stats, no member count, no other brands; names are fictional. The docs screenshot is the cleaned copy (`team_offer_space_docs_clean.webp`): the landing page image's sample text named a competitor app, and that line is edited out.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 24.2 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C12-notahelpdesk en out/audio.wav V=1080x1920
```
The on-screen words follow `out/words.en.json` (local whisper tiny.en). "Drumee" was transcribed as "Drummy".
