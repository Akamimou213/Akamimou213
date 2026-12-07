# C10 v4: Let's say you do (33.5 s, 9:16, voice-over)

Rules: docs/ads-v4-rules.md. The copy comes only from Iris, the v3 script and the VO.

## On-screen text and where it comes from
- **Hook (frame 0):** "Still the one answering every question?" (Iris)
- **Headlines:** the Elijah VO, word for word. Each word appears as it is spoken.
  - "Let's say you tried Drumee for US$1."
  - "You make one workspace for the team."
  - "The files go in, the chat sits right next to them."
  - "A message becomes a task,"
  - "and your client gets one link that expires when you say."
  - "Pretty soon, nobody's asking you where the final file is."
  - "New hires find everything on day one."
  - "And the tool bills? One plan for the whole team."
  - "You might even switch your phone off at dinner."
  - "Your team isn't waiting on you anymore."
- **Names:** "Harbor Coffee" (Iris) and "Nina Park joined Harbor Coffee" (script). Other teammates appear only as initials.
- **UI labels** (all from the real Drumee UI on the landing page): Files, Team Chat, Share, Link share, Link expires, Fri, 6 pm, Download, View only, Access, Revoke anytime, Get link
- **Team card:** "Team", "US$29/month", "for up to 10 people" (script)
- **Lock screen:** "9:47", "No notifications" (approved C09/C10)
- **Word wall:** fragments of the VO only. The highlighted row is "one workspace".
- **End:**
  - logo + "Start for US$1" on one line (script)
  - "Then US$29/month for up to 10 people" (Iris price rule)
- **Skeleton bars** stand in for everything else: messages, file names, task names, times and bills.

## Motion
- **One current:** each headline peels off to the left word by word, and the next one arrives from the right.
- **One object carries the story:** app icon → workspace → share → Team card → phone → task board → violet wall → logo.
- **End card:** settled at 30.1 s, then held for 3.4 s.

## Audio
- **Music:** Bright Brief, starting at src 2.76.
  - The drop lands on "one workspace".
  - The final hit lands on "$1".
- **VO:** Elijah, placed at +0.10 s.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 33.5 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C10-sayyoudo-v4 en out/audio.wav V=1080x1920
```
