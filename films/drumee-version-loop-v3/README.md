# C08 v3 — Which one is final? (8 s seamless loop, 9:16, music only)

- Look: the homepage hero film (white, lilac glows + dot grid, native Files card, icon + wordmark lockup), same kit as C12 v3
- Frame 0: "Which one / is final?" ("final?" in violet)
- Card: "Proposals · Harbor Coffee", copies of one .docx tick past one per beat; the copy in focus gets a violet "final?" chip
- Always on screen: "Co-edit Word files in the browser." / "One version for the team." / "US$1 first month, then US$29/month for up to 10 people"
- Last line: Drumee icon + wordmark, "Start for US$1" button
- Music: ElevenLabs "Open Loop" (out/music.wav, cut by loop_music.py); ticks and pops from music.py

## Build
```bash
python3 -I music.py timeline.json /tmp/score.wav out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.35 --duration 8.0 --ceiling -4 --loop
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-whichfinal-v3 en out/audio.wav V=1080x1920
```
Output: out/C08-whichfinal-v3-916.mp4 (−14.1 LUFS, loop seam SSIM 0.994, QA clean)
