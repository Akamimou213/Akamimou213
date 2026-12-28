# Drumee mobile launch film: the mascot eats the mess

40 s, 16:9, 1080p60. One phone, one take, a clear light studio. The Drumee mascot lives in the app, works it like a finger and eats what slows a growing team down.

| Time | What happens | What it says |
|---|---|---|
| 0–5 | The mascot wakes up in its icon and eats five separate apps | Five apps to run one team |
| 5–8 | It drops them back as the five real tabs of Drumee | Now it's one |
| 8–12 | Migrate from Google Drive: files fall into the workspace | Your files move right in |
| 12–15 | A message is typed and sent next to the file | Talk where the work is |
| 15–17 | Join meeting | Everyone in with one tap |
| 17–20 | Task cards lift off and land in the calendar | See who's on what |
| 21–26 | Members climb, every "+1 seat" gets eaten | Add people, not seats |
| 27–31 | A link goes out, the mascot eats it | Share it with a client / Take it back any time |
| 31–33 | It presses the real access controls | You decide who gets in |
| 34–40 | Back into the icon, then out to become the logo | One app / One price / All yours / For iPhone and Android |

Real: the app screens and their controls (Figma file and store screenshots), the logo, the plan rule (one price per plan, up to its member limit). Made for the film: the file names, the typed message, the member count going up, the five generic app icons, the mascot's mouth.

- `film.js` timeline, camera, mascot, props · `ui.js` the app drawn live on the phone · `engine.js` 3D set · `tools/score.py` original music and effects
- Stills: `node r3.cjs stills 1920x1080 out/f 2.4 24.4` · Film: `python3 -I tools/score.py out/music.wav out/sfx.wav`, master with `motion-reel/scripts/master.py` (music .9, effects 1.35), then `./render.sh 1920x1080 drumee-launch`
- `assets/app/` (app screens) and `out/` stay out of git: this repository is public. three.js comes from `../drumee-mobile-launch/vendor` (MIT), Geist is OFL, icons are Lucide (ISC).
