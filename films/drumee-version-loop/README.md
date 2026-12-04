# C08 "Who has the latest version?" (9:16 seamless loop, 8.9 s)

Meta Reels / Stories loop for the Team US$1 campaign. Concept: the client-work chaos of versions scattered across email, chat,
drive and DMs. Rows of `Brand_brief_v…_FINAL-final.pdf` scroll one beat at a time (108 BPM); the static block below asks the
hook and answers it with the landing page's own line.

- Hook: "Who has the / latest version?" (December plan v6, hook C08)
- Answer: "Talk about the file next to the file." (landing page, verbatim)
- CTA: "Start for $1 →" (landing page button), white Drumee wordmark
- Loop: 16 steps per loop, row content repeats every 8; last frame flows into the first (seam SSIM 0.991)

## Build
```bash
python3 -I loop_audio.py timeline.json <Warm_Reset.wav> out/music.wav out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.45 --duration 8.889 --ceiling -4 --loop
SEGS=3 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-versionloop en out/audio.wav V=1080x1920
```
Output `out/C08-versionloop-916.mp4`: −14.1 LUFS, −3.4 dBFS peak, BT.709, QA clean.
