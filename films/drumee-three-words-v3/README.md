# C11 v3 — Three words (13.2 s, 9:16, music only)

- Look: C12 v3 hero film (white, lilac glow, native UI card, violet word wall, icon lockup)
- Frame 0: "Describe your workday in three words." + three empty numbered rows
- 1.4–3.3 s: the owner's week fills the rows ("Where's that file?" / "Who has access?" / "Just ask me."), then struck through
- 3.9 s (drop): "Files · Chat · Tasks." one word per beat, over the Harbor Coffee card (file lands, Nina's message, message → To do)
- 6.8 s: "Share · Expire · Revoke." over the share panel (expiry only, no password); each row lights up on its word
- 8.7 s: "One team price." + Team card: US$29/month, for up to 10 people, US$1 first month
- 10.2 s: violet word wall → folds into the app icon
- 11.1 s: "Drumee, in three words:" Start / for / US$1. (on the track's last hit), then logo + "Start for US$1", "Then US$29/month for up to 10 people"
- Word choice: "Revoke" instead of "Track" (tracking is not confirmed; "Revoke anytime" is on the share card)
- Music: ElevenLabs "Three-Hit Groove" (user), edited by audio_edit.py
- Output: out/C11-threewords-v3-916.mp4

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/music.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --duration 13.2 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C11-threewords-v3 en out/audio.wav V=1080x1920
```

## VO prompt (optional, ElevenLabs, same voice as C12 "Jon")
- Style: warm, quick, playful; short pauses between words; about 12 s total
- Lines (each should land on its on-screen time):
  - 0.2 s "Describe your workday in three words."
  - 1.4 s "Where's that file? Who has access? Just ask me."
  - 3.9 s "Okay. Files." · 4.85 s "Chat." · 5.8 s "Tasks."
  - 6.8 s "Share." · 7.3 s "Expire." · 7.75 s "Revoke."
  - 8.7 s "One team price."
  - 11.0 s "Drumee, in three words: start for one dollar."
- To add it: place the take with an audio_edit step (as in C12) and add `--vo out/vo_placed.wav:1.6` to master.py
