# C10 "Let's say you do" (9:16, 37.6 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. Future-pacing grammar adapted from the user's reference ad. It continues C09's owner insight ("you're the help desk") and calls back to C09's 9:47 PM lock screen. Brief and prompts: `docs/brief.md`.

| Time | Picture | VO (captions as word pills in the safe zone) |
|---|---|---|
| 0–8.15 | Real Team US$1 landing page; cursor finds "Get started for $1", a pause icon freezes the moment; click on "do" | "Let's talk about this moment… Let's say you do." |
| 8.15 | Kick drop. Native "Create a workspace" (Lumen Studio) | "You make one workspace for the team." |
| 10.4 | Real files + chat screen: files drop into the grid, the camera pans to the chat beside them | "The files go in. The chat sits right next to them." |
| 13.3 | Native: hover → Create task → card lands in To do | "A message becomes a task." |
| 15.0 | Real landing-page share card; Password and Link expires light up on the words | "…one link with a password and an expiry date." |
| 18.9 / 21.9 | Real team chat; real doc + "Mia joined Lumen Studio" | "Pretty soon… New hires find everything on day one." |
| 24.5 | Native Team plan card: $29/mo, "One price for the team, not per seat", US$1 first month | "And the tool bills? One plan for the whole team." |
| 27.5 | C09 lock screen 9:47, "No notifications", phone switches off on "off" | "Heck, you might even switch your phone off at dinner." |
| 29.7 | Montage of the real screens, cut on the music's 2-beat grid | "Because your team isn't waiting on you anymore…" |
| 34.35 | End card: the landing page H1 "Run your team's client work in one workspace.", offer, wordmark + CTA on one line; final music hit on "Drumee." | "Drumee. Start for $1." |

Claims: client sharing is shown as a share link (password, expiry, view only), not as a guest in the workspace (Team = 1 workspace). No AI, no stats, no member count. The plan card lists only Team features from drumee.com/pricing plus approved wording. Names are fictional.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 37.6 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C10-sayyoudo en out/audio.wav V=1080x1920
```
Captions come from `out/words.en.json` (local faster-whisper tiny.en), corrected against the script ("Drumee" was heard as "drummy").
