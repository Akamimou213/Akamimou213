# Drumee mobile launch film

**Idea:** a workspace is a real place. The phone is a building, and every claim is something that happens in it.

26.4 s, 60 fps, 100 BPM. 9:16 and 16:9 from the same set. No voice-over: the claims are read on screen.

| Time | On screen | Picture |
|---|---|---|
| 0.0 | This is an office. | A tower at dusk, seen from the ground |
| 2.4 | It fits in your pocket. | A coffee cup lands beside it: the tower is a phone |
| 4.8 | One space for your team. One for each client. | Workspace rows slide out of the home screen like drawers. Client spaces become separate buildings |
| 8.4 | Chat stitched to files. | A file, its thread and a reply lock into one block and move together |
| 11.4 | Meetings and tasks in one calendar. | Events and tasks rise from the calendar like a city while the sun crosses it |
| 15.0 | Private meetings you control. | The call is four lit windows at night. The host turns them off |
| 18.6 | Share your files securely. Revoke anytime. | "Get link" builds a bridge for the file. Revoke, and the bridge falls |
| 22.2 | Built to be yours. | The Drumee mark lands on top of its building and winks |

## Sources

- Home, files and chat screens: the "Drumee mobile v2" Figma file, exported at 4x on 26 Dec 2026.
- Calendar, meeting and secure share screens: Google Play listing, version 2.3, 26 Dec 2026.
- Claims: store screenshots and description. "This is an office" and "It fits in your pocket" are ours.
- Hosts can turn cameras off for everyone: App Store release notes, version 2.3.
- Type: Bricolage Grotesque (OFL). Music and effects: made for this film in `score.py`.

## Build

```bash
python3 -I score.py out/music.wav out/sfx.wav
```
```bash
python3 -I ../../.claude/skills/motion-reel/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.85 --duration 26.4
```
```bash
./render.sh V 1080x1920
```

`film.js` holds the set, light, camera and timing. Screens are plain images in `assets/app/`, so a new design is a file swap.
The app screens in `assets/app/` stay out of git.
