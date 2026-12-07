# C11 v4 — Three words (20.2 s, 9:16, voice-over)

- Look: the hero film (white, lilac glow, native Drumee card, app icon + wordmark lockup)
- Copy rule: docs/ads-v4-rules.md (Iris + v3 script + VO word for word; all other UI is skeleton bars)
- Voice: Jon's C11 take; "lock" is cut (see "Track" below)
- Music: "Three-Hit Groove"
  - it stops on "Okay, try these."
  - it drops on "Files"
  - it hits on the logo row and the CTA click
- Output: out/C11-threewords-v4-916.mp4

## Scenes (film time)
- 0.0: "Describe your workday in three words." (readable on frame 0)
- 3.2 / 4.4 / 5.7: "Where's that file?" · "Who has access?" · "Just ask me." fill three rows, word by word
- 6.4: struck through; 6.9 "Okay, try these."
- 8.4: "Files · Chat · Tasks"
  - files drop into the Harbor Coffee card
  - Nina Park's message arrives
  - a click turns it into a To do card
- 10.6: "Share · Expire · Track"
  - the share panel opens (expiry only)
  - the Link expires toggle switches on
  - Get link turns into the link field
- 12.8: "One team price." with the card "US$29/month / for up to 10 people" (rack-focus swap on the same card)
- 14.3: "Drumee, in three words:"
- 15.4: the card folds into the app icon
- 16.1: "Start / for / US$1."
- 17.2: the icon docks into the logo row and the "Start for US$1" pill lands; 18.1 click
- 17.7–20.2: end card held, settled (2.5 s)

## "Track" — VO needed
- Iris: "Share · Expire · Track" (replaces "lock")
- Until the new take arrives:
  - "Share," and "expire." come from the old take
  - **"track" is silent** at film 11.95–12.50 s; the word still lands on screen at 11.95
- Generate in ElevenLabs:
  - voice: **Jon** (same voice and settings as the C11 take)
  - line: **"Share, expire, track."**
  - pacing: like the take's "Files, chat, tasks." — about 0.65 s between words, about 1.6 s in total
- To drop it in, re-time `lines[1]` in timeline.json to the take's "Expire" and "Track" onsets.
  - `python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav <share_take.wav>`
  - the take starts on "Share" at 10.63

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 20.2 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C11-threewords-v4 en out/audio.wav V=1080x1920
```
- `out/vo_src.wav` is the Jon C11 mp3 (0ae4442b…) converted to 48 kHz stereo.
