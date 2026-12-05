# C11 "In three words" (9:16, 19 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. The pattern comes from the category's longest-running ads in Motion: one question answered fast, a word per beat (see `docs/motion-reference-dec.md`). Here it is rebuilt around the owner's own workday, with no testimonials.

**Look:** black, then paper, then violet, with one accent colour, Geist plus Geist Mono labels, and three numbered slots as the device. It differs from C09 and C10.

| Time | Picture | VO |
|---|---|---|
| 0–3.3 | Black. "Describe your workday / in three words." the three word rows wait | "Describe your workday in three words." |
| 3.3–7.0 | The owner's week fills the three rows, a word per hit, one thump each | "Where's that file? Who has access? Just ask me." |
| 7.0–8.6 | The music stops dead | "Okay, try these." |
| 8.6–10.7 | Paper, and the drop. Real files screen → real chat → the message becomes a native task | "Files, chat, tasks." |
| 10.7–13.1 | Real share card: header, Password, Link expires light up on the words | "Share, lock, expire." |
| 13.1–14.35 | Native Team card: $29/mo, "One price for the team, not per seat", US$1 first month | "One team price." |
| 14.35–19 | Violet. "Drumee, in three words:" → the rows fill with **Start / for / $1.** on the track's last hit. Then the offer line and the wordmark + CTA on one line | "Drumee, in three words: Start for one dollar." |

**Claims:** sharing is shown as a share link (password, expiry). No AI, no stats, no member count, no other brands. Names are fictional.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 19.0 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C11-threewords en out/audio.wav V=1080x1920
```
The on-screen words are the captions, timed from `out/words.en.json` (local whisper tiny.en). "Drumee" was transcribed as "Drew me", so check the pronunciation.
