# C03 v5: Every hire, another bill. (9:16, 11.1 s, music only, test ad)

- Look: the homepage hero film (docs/hero-style.md). Centred one-idea screens, colour role tiles with label pills, no grey placeholders.
- v5 changes (user, 7 Dec: "so slow", "more context"):
  - shorter: 15.5 s → 11.1 s
  - hires land one per beat
  - the seat badge counts the bill
  - the turn is the hero's "tools → 1 workspace → one bill" move

## Beats (108 BPM)
- 0–2.2 s: five colour role tiles land one per beat. Each has a role pill and a "+1 seat" chip. The badge counts 1 seat → 5 seats.
- 2.8 s: the badge is struck through.
- 3.06–3.33 s: a beat of stillness (the music rests). Then the tiles flow into one deck, whose front tile is the Drumee tile, landing on the drop. The badge becomes "1 price".
- 3.33 s: the headline changes to "Up to 10 people, one price."
- 3.9–5.4 s: nine people fill a 10-slot strip, and the "1 price" badge stays fixed.
- 6.1 s: the Drumee tile flies into the centred lockup, and the CTA comes in beside it. Price line under. The end is settled by about 7.1 s, the click is at 8.0 s, and the end card holds until 11.1 s.

## Every readable word on screen, with its source
- "Every hire, / another bill." / "Each one charges per person.": v3 script, first frame
- Designer, Copywriter, Account manager, Developer, Freelancer, each with "+1 seat": v3 script tiles
- "1 seat" … "5 seats" → "1 price": old C03 build (films/drumee-every-hire)
- "Up to 10 people, one price.": Iris
- Member initials (NP, PR, AL, JC, MS, KT, RD, BV, SL): old C03 proof (Team plan = up to 10), initials only
- "Start for US$1" + "Then US$29/month for up to 10 people": v3 end card
- "drumee": official wordmark

## Build
```bash
python3 -I edit_music.py timeline.json <Warm_Reset.wav> out/music.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.75 --duration 11.111 --ceiling -4
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C03-everyhire-v5 en out/audio.wav V=1080x1920
```
- Output: out/C03-everyhire-v5-916.mp4
- −14.1 LUFS, peak −2.5 dBFS
- Text check, motion QA and corners all clean
