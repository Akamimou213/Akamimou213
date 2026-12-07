# C03 v4: Every hire, another bill. (9:16, 15.5 s, music only, test ad)

Strictly the v3 script. Only the look (homepage hero film) and the motion changed.

## Beats (108 BPM)
- **0–4.4 s:** one seat tile drops in every 2 beats (Designer → Freelancer); the newest is on top.
- **5.0–6.7 s:** four more land, one per beat. The list compresses into a deck (the pile).
- **7.0–7.5 s:** stillness; the music rests.
- **7.5–7.78 s:** every tile accelerates into one violet Drumee tile, which lands on the music's drop with a halo ring. The hook exits upward and "Up to 10 people, one price." enters mid-flight.
- **7.8–10.0 s:** a slow push on the Drumee tile while the line reads.
- **10.0 s:** the tile flies into the lockup row (nudge curve), the wordmark wipes in, then the CTA and price follow.
  - Settled by ~10.9 s; click at 11.67 s.
  - Held to 15.5 s (3.8 s after the click).

## Every readable word on screen, with its source
- "Every hire, another bill." / "Each one charges per person.": v3 script, first frame and 0–5 s
- "Designer", "Copywriter", "Account manager", "Developer", "Freelancer", each with "+1 seat": v3 script seat tiles
- "Up to 10 people, one price.": Iris (v3 script, 8–11 s)
- "Start for US$1" / "Then US$29/month for up to 10 people": v3 script end card
- "drumee": official wordmark

## Build
```bash
python3 -I edit_music.py timeline.json <Warm_Reset.wav> out/music.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.5 --duration 15.5 --ceiling -4
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C03-everyhire-v4 en out/audio.wav V=1080x1920
```
- Output: out/C03-everyhire-v4-916.mp4
- −14.2 LUFS, peak −3.5 dBFS
- Text check clean; QA motion and corners clean
