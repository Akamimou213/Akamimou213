# C12 v5: Not a help desk (17.5 s, 9:16)

- Follows Iris's notes, the v3 script and the VO. Look: the homepage hero film (docs/hero-style.md).
- Output: out/C12-helpdesk15-v5-916.mp4 (−14.1 LUFS)
- VO: Jon (7 Dec take). Music: Late Afternoon Loop.

## Story
- **0–2.8 s:** "You started a business. Not a help desk." Centred, with "help desk" struck through.
- **"Run clients, not file hunts.":**
  - The Files tile pops in and opens into the Harbor Coffee card.
  - The cursor goes straight to Launch_deck.pptx, and the other files step back.
- **"Projects, not reply chains.":**
  - The same card swaps to Chat.
  - Nina's message "Slide 4 needs the new pricing" goes through Create task and becomes a To do card.
- **"Send links, not attachments.":**
  - Launch_deck.pptx sits in the composer as a paperclip attachment.
  - It turns into a link chip and is sent as a link.
- **"Drumee…":**
  - Pull back to one Harbor Coffee window holding Files and Chat.
  - The panes fold into the Files, Chat and Tasks tiles.
  - The tiles stack into the Drumee icon.
- **End:**
  - The logo writes on, then "Run your team's client work in one workspace."
  - Logo + "Start for US$1" on one line, with "Then US$29/month for up to 10 people" under it.
  - Settled by about 14.6 s, held to 17.5 s.

## Every word on screen, and where it comes from
- **Hook and the three lines:** v3 script + VO (Iris: "Send links, not attachments.")
- **"Run your team's client work in one workspace.":** script + VO, also the landing-page H1
- **"Start for US$1" / "Then US$29/month for up to 10 people":** Iris's end card
- **"Harbor Coffee", "Nina Park":** Iris
- **Hero film channel card:** "#launch", "9:48 AM", "Slide 4 needs the new pricing", "Launch_deck.pptx", "Presentation · 4.2MB", "Create task", "To do"
- **Landing-page Files grid:** "Brand_brief_v3.pdf", "Budget_Q4.xlsx", "Campaign_copy.docx"
- **Hero film tile pills:** "Files", "Chat", "Tasks"
- No grey placeholder bars, no share panel, no Expire/Track wording.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 17.5 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C12-helpdesk15 en out/audio.wav V=1080x1920
```
