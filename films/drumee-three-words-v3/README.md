# C11 v5 — Three words (19.0 s, 9:16, voice-over)

- Look: the homepage hero film (white, lilac glow, colour app tiles with label pills, real Drumee UI, icon + wordmark lockup)
- Only Files, Chat, Tasks (user, 7 Dec): the share / expire / track beat and the VO line "Share, lock, expire." are cut
- No skeleton bars, no grey placeholder text
- Voice: Jon's C11 take, no new take needed
- Music: "Three-Hit Groove"; stops on "Okay, try these.", drops on "Files"
- Output: out/C11-threewords-v5-916.mp4 (−14.1 LUFS)

## Scenes (film time)
- 0.0 "Describe your workday in three words." (frame 0)
- 3.2 / 4.4 / 5.7 "Where's that file?" · "Who has access?" · "Just ask me.", struck through on 6.4
- 6.9 "Okay, try these."
- 8.4 "Files": Files tile lands; Launch_deck.pptx arrives in the Harbor Coffee card
- 9.2 "Chat": Chat tile; Nina Park's message "Slide 4 needs the new pricing"
- 9.6 click on Create task; 9.8 "Tasks": Tasks tile; the same message grows into the To do card
- 10.8 "One team price.": the three tiles and the card fold into one Drumee tile, which opens into "US$29/month · for up to 10 people"
- 12.4 "Drumee, in three words:"; 13.5 the card folds into the app icon
- 14.1 "Start / for / US$1."; 15.3 logo + "Start for US$1" pill; 16.1 click; held to 19.0

## Every readable string and its source
- VO verbatim + v3 first frame: hook, the three questions, "Okay, try these.", "One team price.", "Drumee, in three words:", "Start for US$1."
- v3 script: "Files · Chat · Tasks" (also the tile pills), "US$29/month", "for up to 10 people", "Start for US$1" pill
- Iris: Harbor Coffee, Nina Park
- Homepage hero film (real UI): Launch_deck.pptx, Presentation · 4.2MB, Slide 4 needs the new pricing, Create task, To do, Medium

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo_src.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 19.0 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C11-threewords-v5 en out/audio.wav V=1080x1920
```
