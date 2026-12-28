# Drumee mobile app launch film (Remotion)

55 s, 1920 x 1080, 60 fps. A product launch for the Drumee mobile app, for teams that work with clients.

## The film

| Time | Voice | Picture |
|---|---|---|
| 0 | Hire one person, and you pay for one more seat. Hire ten, and you pay for ten more. | People join a team; each one brings a seat to pay for |
| 5.2 | And your client work? It's still scattered across different apps. | One project's file, feedback, email, task and call, each in a different app. No price here |
| 8.7 | Meet Drumee. The workspace for client work. | The mascot lands and clears the mess; the field it leaves becomes the phone |
| 12.3 | Your team and your clients, together in one place. | The words fly into the phone and become messages in one workspace |
| 16 | Open a file, and the whole conversation is right there with it. | A file leaves the phone with its comments attached |
| 20.5 | Your email comes in here too. | New mail drops into the inbox |
| 22.8 | Any message becomes a task, so everyone knows who's on it, and when it's due. | Message, task card, board, person, date, calendar |
| 28.2 | And when you need to talk, start the meeting from the same chat. | "Join meeting" opens into the call |
| 32.4 | Drumee doesn't charge you per seat. It's one price for your whole team. Hire one person, or hire ten. The price stays the same. | The first shot returns; one landing knocks the seats away; people join and the price does not move |
| 40.3 | Your clients trust you with their data. Here it's encrypted, and you decide who gets in, what they can do, and when their access ends. | The words get encrypted; then the real sharing controls, one per phrase |
| 49.5 | So run your next client project on Drumee. | The mascot becomes the official logo, the last word of the sentence |

**The price rule:** the price is per seat, meaning per person. It is never shown or said next to a number of apps, because nobody pays for using different tools.

## How it is built

- Every frame is a pure function of time (`src/lib/motion.ts`), so any moment can be drawn on its own.
- `src/lib/cues.ts` is the clock: voice phrases, the beat (124 BPM) and the landing at 8.71 s, where the music drops.
- `src/ui/` is the app, version 2.3, rebuilt as live components from its App Store screens. Nothing is an enlarged screenshot.
- `src/lib/mascot.tsx` moves the mascot: the official mark, given volume by `tools/bake_mascot.py`. It causes each change.
- Motion blur is real: fast moments are drawn 5 to 16 times inside one exposure and averaged in linear light.

```bash
npm install
```
```bash
npx remotion studio
```
```bash
node tools/render.mjs out/raw.mp4 1 60 blur
```
```bash
python3 -I tools/mix.py && python3 -I ../../.claude/skills/motion-reel/scripts/master.py out/mix.wav out/bed.wav:1.0 --duration 55.4 --vo out/vo.wav:1.0 --carve 7 --duck 5 --lufs -14
```
```bash
python3 -I tools/finish.py out/raw.mp4 out/drumee-app-launch.mp4 out/mix.wav
```

`tools/stills.mjs` draws check frames. Use the headless shell: full Chromium sometimes captures half-painted 3D frames.

## What is real, and what is not

- **From the App Store screens (2.3):** files, chat, board, calendar, meeting, secure share, names and portraits.
- **From drumee.com:** the mail design, "encrypted in transit and at rest", one price per plan up to its member limit, the logo.
- **Drawn for the film, to confirm with the product team:** the phone version of the inbox, the message menu with "Turn into a task" (the feature is in the 2.3 release notes, its exact screen was not available), the date shown under Link Expiration, and all message texts.

## Not in this repository

It is public, so app portraits, voice, music and effects stay out (`public/app`, `public/audio`).

- Music: "Deep Urban", Mixkit Stock Music Free License (web and social ads allowed; not TV or radio).
- Effects: Freesound, all CC0: 882265, 878248, 878237, 877976, 879272, 878601, 878249 (Qvantor), 528561 (Jummit), 883407, 882366 (SignatureSoundsOrg), 683101 (florianreichelt), 882994 (Ontrar-dd), 651514 (1bob), 648387 (Korczu).
- Voice: ElevenLabs, "Christian - Warm American Commercial".
- Remotion is free for companies of up to 3 people; larger ones need a licence.

## Vertical film (1080 x 1920)

The mobile version, and the one being worked on. Same strategy, script and voice as the wide film; the picture is new.
Status: small motion draft, waiting for approval. No full render before that.

**One idea for the motion:** one phone, one shot. The phone is in the frame from the first second to the logo and there is no cut.

| Part | How it moves |
|---|---|
| Camera | `CAM` in `src/vertical/film.tsx`: it pulls back for the bill, moves in on the messages and faces, returns when a line has to be read |
| Screens | Only phone gestures: push, slide up, a tapped thing that grows into the next screen, a notification that drops from the island |
| Things that pop out | Seat blocks, project pieces, the mail, the task card, Lucas, the date, the lock. Each one comes from the app or goes back into it |
| Mascot | It is the thumb: every tap, hold, drop and slam is one of its landings (`STEPS`) |
| Words | One short line above the phone, on the spoken word |
| Seats to pay for | Always outside the app, always one per person, never next to an app |

Drawn for the film, not taken from a screenshot: Home with the client workspaces, the list of people and roles, the file with its comments,
the phone inbox, the "Turn into a task" menu. They follow the 2.3 release notes and the App Store text; check them against the app.
"Same price" always carries the line "One price per plan, up to its member limit".

```bash
node tools/pack.mjs /tmp/pack && export SERVE=/tmp/pack        # pack once, then:
bash tools/look.sh sheet.png 0 12 4 0.2 12                     # contact sheet of 0-12 s, 4 frames a second (seconds)
python3 -I tools/mix.py tall && python3 -I ../../.claude/skills/motion-reel/scripts/master.py out/tall-mix.wav out/tall-bed.wav:1.0 --duration 55.4 --vo out/tall-vo.wav:1.0 --carve 7 --duck 5 --lufs -14
bash tools/draft.sh out/draft.mp4 0.5 5 out/tall-mix.wav       # small draft with motion blur and sound (minutes)
```
