# Drumee mobile launch film (Remotion)

**Idea:** the table your first three people sat at. As the team grows the table stretches until everyone is far apart. Then it snaps back and becomes the phone.

60 s, 1920x1080, 60 fps, 120 BPM. Test version, voice-led.

| Time | Voice | Picture |
|---|---|---|
| 0 | Remember when it was just the three of you? One table. One conversation. And you were unstoppable. | Three people around a table |
| 8.5 | Then you grew! | The table stretches out of frame |
| 10 | And suddenly, it takes five apps to answer one question. | One question thrown from app to app |
| 14 | Every new hire sends you another bill. | Invoices land, one per person: "+1 seat" |
| 16.7 | And who has your files now? Honestly... you're not sure. | Files multiply, faces turn into question marks |
| 21 | You didn't build a team to feel this far apart. | Two people at the ends of an empty table |
| 24.5 | So bring them back. All of them. Right into your pocket. | Everyone returns, the table becomes the phone, the phone drops into a pocket |
| 29 | Meet Drumee! Ask. Share. Answer. Assign. Plan. Meet. | A finger works the real app: sends the same question, shares the contract, the client's yes arrives, the task gets a person, the kick-off is dropped on Wednesday and opens into the call |
| 37 | The whole company, moving like it's day one. | |
| 40 | Somebody new joins? Good! The price doesn't even blink. | The mascot wears the price and does not blink |
| 45 | Somebody leaves? Their access leaves with them. | Each link snaps back to the phone |
| 49.5 | So go. Hire. Dream bigger! Grow big... and stay close. Drumee. | The first picture again, now with everyone around the phone |

## What is real

- **App screens:** Google Play listing 2.3 and the "Drumee mobile v2" Figma file. Mail rows come from the website, since there is no phone picture of Mail yet.
- **Price:** one price per plan, not per person, within the plan's member limit (the film says so).
- **Access:** removing a member ends their access, as shown in Drumee's own homepage film.
- **Written for the film:** the script, the question "Did the client say yes?", the client's reply, the "Kick-off" event, the five generic apps, the invoices and the head counts.
- **Portraits:** stock faces from Drumee's own screenshots. Check their licence before paid use.

## Look

Flat paper, neutral shadows, no glows. Violet belongs to Drumee: the mascot, the pocket, the table's edge and one word per line. A result only happens when something causes it: a touch, a drop, a landing.

## Sound

- Voice: ElevenLabs, "Michael Bongiorno - Bright and Inspiring" (`public/audio/voice-take.mp3`), cut onto the beat by `tools/voice.py`.
- Music and effects: made for this film in `tools/score.py`.

## Build

App screens, portraits, the mix and renders are not in the repository.

```bash
python3 -I tools/voice.py public/audio/voice-take.mp3 public/audio/vo.wav
```
```bash
python3 -I tools/score.py out/music.wav out/sfx.wav
```
```bash
python3 -I ../../.claude/skills/motion-reel/scripts/master.py public/audio/mix.wav out/music.wav:0.66 out/sfx.wav:0.78 --duration 60 --vo public/audio/vo.wav:1.15 --carve 6 --duck 5
```
```bash
tools/render.sh draft 0.5
```
```bash
tools/final.sh film
```

`tools/stills.cjs` renders check frames, `tools/sheet.sh` puts them on one sheet, `tools/flicker.py` finds pieces that vanish for a single frame.

| File | Holds |
|---|---|
| `src/Film.tsx` | the film, scene by scene |
| `src/ui.tsx` | springs, type, depth, phone/table, mascot |
| `src/Opening.tsx`, `src/kit.tsx` | an earlier 3D-hand test, dropped |

Remotion is free for individuals and organisations of up to 3 people. A bigger company needs a licence: https://www.remotion.dev/docs/license/pricing
