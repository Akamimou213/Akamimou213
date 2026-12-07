# C10 v5 "Let's say you do" (9:16, 33.5 s, Elijah VO)

- Look: drumee.com hero film (docs/hero-style.md). White, violet glows, real UI, no grey placeholders.
- One thread, one direction (left). Each VO line has the picture that shows it.

## Beats
- **0–2.6 "Still the one answering every question?"**
  - The owner's phone.
  - Sarah's and Bob's questions land on it as notifications.
- **"Let's say you tried Drumee for US$1."**
  - The phone leaves.
  - The "Start for US$1" button arrives.
  - A click opens the app (the button morphs into the dialog).
- **"You make one workspace for the team."**
  - "Create a workspace" dialog.
  - "Harbor Coffee" types in.
  - The team joins, then Create.
- **"The files go in, the chat sits right next to them."**
  - Launch_deck.pptx is dropped into the drop zone and becomes the file row.
  - The chat appears under it.
- **"A message becomes a task,"**
  - "Slide 4 needs the new pricing" is hovered, then Create task.
  - The same words land as a To do card.
- **"and your client gets one link that expires when you say."**
  - One link chip, Launch_deck.pptx.
  - A timer badge winds down on "expires".
- **"Pretty soon, nobody's asking you…"**
  - The same phone, small: No notifications.
  - Bob Le opens the file himself.
- **"New hires find everything on day one."**
  - "Nina Park joined Harbor Coffee".
  - Nina goes straight to the file.
- **"And the tool bills? One plan for the whole team."**
  - Colour tool tiles (Files, Chat, Tasks, Meetings, Docs, Sharing) fold into one Drumee tile.
  - That tile opens into the Team card: US$29/month, for up to 10 people.
- **"…switch your phone off at dinner."** The same phone: 9:47, No notifications, switches off.
- **"Your team isn't waiting on you anymore."** Bob Le and Sarah each tick their own task with their own cursor.
- **"Drumee, start for $1."**
  - The task card folds into the app icon, then the logo row.
  - "Start for US$1" button.
  - "Then US$29/month for up to 10 people".
  - Settled by about 30.5 s, held to 33.5 s.

## Every on-screen string and its source
- **VO, word for word (captions):** all headline lines ("$1" written as "US$1").
- **Iris:**
  - "Still the one answering every question?"
  - Harbor Coffee, Nina Park
  - "Then US$29/month for up to 10 people"
- **v3 script:**
  - "Nina Park joined Harbor Coffee"
  - Team, US$29/month, for up to 10 people
  - "Start for US$1"
- **Old C10 build:**
  - Create a workspace, Workspace name, Create, Create task, To do
  - Sarah, "Can someone update slide 4 with the new pricing?"
  - "Review branding sections"
  - 9:47, No notifications
- **Hero film:**
  - Bob Le, "Slide 4 needs the new pricing"
  - Launch_deck.pptx, 4.2MB · Show in folder
  - Today, Drop files to upload here, Medium
  - tool labels Files, Chat, Tasks, Meetings, Docs, Sharing
- **VO "where the final file is":** "Where's the final file?"

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 33.5 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C10-sayyoudo-v5 en out/audio.wav V=1080x1920
```
