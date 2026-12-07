# C10 v3 — Let's say you do (31.8 s, 9:16, voice-over)

- Look: the homepage hero film, same system as C12 v3
- One object carries the whole film: app icon → create card → workspace → Team card → phone → task board → violet wall → logo
- Frame 0: "Still the one answering every question?" + team notifications piling up
- Click on "$1" (music drop) sweeps the notifications away
- Harbor Coffee: files go in → camera pans to the chat → message becomes a task
- Share panel: expiry only (no password, no tracking)
- Nina Park joins on "new hires"
- Tool bills: generic, no brands, no prices → fold into the Team card "US$29/month for up to 10 people"
- Phone off at dinner
- Teammates tick their own tasks with their own cursors (no automation)
- End: "Run your team's client work in one workspace." + logo and "Start for US$1" on one line + "Then US$29/month for up to 10 people"
- VO: Elijah (ElevenLabs, 7 Dec) · Music: Bright Brief, drop on "$1", final hit on "Drumee"

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 31.8 --ceiling -2
SEGS=3 CAPTIONS=0 bash $S/scripts/render-all.sh . C10-sayyoudo-v3 en out/audio.wav V=1080x1920
```
