# C10 "Let's say you do" (9:16, 37.6 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. Future-pacing grammar adapted from the user's reference ad. It continues C09's owner insight ("you're the help desk") and calls back to C09's 9:47 PM lock screen. Brief and prompts: `docs/brief.md`.

| Time | Picture | VO (captions as word pills in the safe zone) |
|---|---|---|
| 0–8.15 | Real Team US$1 landing page, almost full-bleed; a pause icon freezes the moment; on "or go back to answering everyone's questions" five notifications pile in, one per word beat (buzz each); the click on "do" sweeps them away | "Let's talk about this moment… Let's say you do." |
| 8.15–15.0 | One continuous shot: native "Create a workspace" (Lumen Studio) → Create → the real files screen, empty; files drop into the grid → camera pans to the chat beside them → hover Sarah's real message → Create task → "Review branding sections" lands in To do | "You make one workspace for the team. The files go in. The chat sits right next to them. A message becomes a task." |
| 15.0 | Real landing-page share card; Password and Link expires light up on the words | "…one link with a password and an expiry date." |
| 18.9 / 21.9 | Real team chat; real doc + "Mia joined Lumen Studio" | "Pretty soon… New hires find everything on day one." |
| 24.5 | Four generic "per seat" tool bills stack up (no prices, no brands), then collapse into the Team plan card: $29/mo, "One price for the team, not per seat", US$1 first month | "And the tool bills? One plan for the whole team." |
| 27.5 | C09 lock screen 9:47, "No notifications", phone switches off on "off" | "Heck, you might even switch your phone off at dinner." |
| 29.7 | Native task board: five cards move To do → In progress → Complete by themselves, one move per beat, until everything is done | "Because your team isn't waiting on you anymore. They're just getting on with it." |
| 34.35 | End card filling the frame: the landing page H1 "Run your team's / client work / in one workspace.", offer, wordmark + CTA on one line | "Drumee. Start for $1." |

Claims: client sharing is shown as a share link (password, expiry, view only), not as a guest in the workspace (Team = 1 workspace). No AI, no stats, no member count. The plan card lists only Team features from drumee.com/pricing plus approved wording. Names are fictional. The docs screenshot is a cleaned copy (`team_offer_space_docs_clean.webp`): the landing page image's sample text named a competitor app, and that line is edited out.

v2 (after feedback): product window almost full-bleed (runs on under Meta's bottom UI, no copy there), notifications fill the hook's dead air, the build is one continuous shot, the bills beat is shown, the repeated montage is replaced by the self-running board, bigger end card.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 37.6 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C10-sayyoudo en out/audio.wav V=1080x1920
```
Captions come from `out/words.en.json` (local faster-whisper tiny.en), corrected against the script ("Drumee" was heard as "drummy").
