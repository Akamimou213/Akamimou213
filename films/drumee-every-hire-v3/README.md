# C03 v3: "Every hire, another bill." (15.5 s, 9:16, music only, test ad)

- Look: the homepage hero film, the same system as C12 v3 (white ground, lilac glows, native UI cards, violet word wall, icon lockup)
- Frame 0: "Every hire, another bill." + "Each one charges per person." + the bill card
- 0–5.6 s: Monthly bill card, one "+1 seat" row per hire (Designer → Freelancer), counter 1 → 5 seats
- 6.1 s: the card folds into the Drumee app icon
- 7.2 s: the icon opens into the Harbor Coffee workspace: "Up to 10 people, one price.", 9 people join (max 9 shown), "1 price" badge, Files · Chat · Tasks · Meetings
- 10.0 s: violet word wall ("one price") folds into the icon
- End: "One team, one price." · "Files, chat, tasks and meetings." · logo + "Start for US$1" · "Then US$29/month for up to 10 people"
- No "not per seat", no password, no prices per seat
- Music: "Warm Reset" (ElevenLabs), already cut to the 108 BPM grid

## Build
```bash
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --duration 15.5 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C03-everyhire-v3 en out/audio.wav V=1080x1920
```
