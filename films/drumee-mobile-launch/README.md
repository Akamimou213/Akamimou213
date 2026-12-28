# Drumee mobile launch film

**Idea:** a workspace is a real place. The phone is a building, and every claim is something that happens in it.

27.6 s, 60 fps, 100 BPM. 9:16 and 16:9 from the same set. No voice-over: the claims are read on screen.

One take: after the hook the camera flies into the phone and goes from room to room through the screens. At the end it pulls
back out, and everything was inside the phone.

| Time | On screen | Picture |
|---|---|---|
| 0.0 | This is an office. | A tower seen from the ground |
| 2.4 | It fits in your pocket. | A Drumee mug lands beside it: the tower is a phone |
| 4.8 | One space for your team. One for each client. | Workspace rows slide out like drawers. Client spaces become separate buildings |
| 8.4 | Chat stitched to files. | A file, its thread and a reply lock into one block and lift together |
| 11.4 | Meetings and tasks in one calendar. | Events rise like a city, and the Drumee mark hops from roof to roof |
| 15.0 | Private meetings you control. | The call is four lit windows at night. The host turns them off |
| 18.6 | Share your files securely. Revoke anytime. | "Get link" builds a bridge for the file. Revoke, and the bridge falls |
| 22.2 | Built to be yours. | The camera leaves the phone and the mark lands on top of it |

## Brand

Ink `#0B0A21`, indigo `#433CC5`, violet `#5950FF`, lavender `#BEBBFF` and `#E4E3FF`, white. The fine grid and the glow come from the
brand backgrounds. One violet phrase per line. The mark is indigo with a thick white outline and white eyes.

## Sources

- Home, files and chat screens: the "Drumee mobile v2" Figma file, exported at 4x on 26 Dec 2026.
- Calendar, meeting and secure share screens: Google Play listing, version 2.3, 26 Dec 2026.
- Claims: store screenshots and description. "This is an office" and "It fits in your pocket" are ours.
- Hosts can turn cameras off for everyone: App Store release notes, version 2.3.
- Type: Geist (OFL), the brand font. Music and effects: made for this film in `score.py`.

## Build

```bash
python3 -I score.py out/music.wav out/sfx.wav
```
```bash
python3 -I ../../.claude/skills/motion-reel/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.85 --duration 27.6
```
```bash
./render.sh V 1080x1920
```

`film.js` holds the set, light, camera and timing. Screens are plain images in `assets/app/`, so a new design is a file swap.
The app screens in `assets/app/` stay out of git.

## Dropped draft: `draft-voice.html`

A second, voice-led version of this film. **The concept (renting an office from five landlords) was rejected and must not be delivered.**
The code stays because parts of it are reusable:

| File | Reuse |
|---|---|
| `vo.py`, `vo.js`, `assets/vo/` | cut a recorded take into phrases, place them on the film's timeline, get a time for every word |
| `scenes.js` (`CARDS`, `setType`, `type`) | headlines whose words arrive exactly when they are spoken |
| `stage.js` | phone, interface slabs, light, camera, mascot |
| `scenes.js` (`dive`, `through`, `rush`) | even zoom through an opening into the next scene |
| `score-voice.py` | music and effects written to sit under a voice |

Preview a frame (needs the app screens, which are not in the repository): `PAGE=draft-voice.html node r3.cjs stills 540x960 out/check 22.9`
