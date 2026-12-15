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

## Vietnamese cut (`--lang vi --variant VI`)
Same film for the Vietnam test: same layout, cards and motion; every word on screen, the voice and the font in Vietnamese.
17 s, 1:1 and 9:16: `out/C12-helpdesk15-vi-VI-{S,V}.mp4`.
- **How:** nothing is edited in the MP4. `build_vi.py` writes `copy.vi` (all strings, including the hook, the three pairs
  and the H1) and `variants.VI` (timing). Every time the English cut ties to a spoken word moves to the same word in the
  Vietnamese voice; the in-between motion is mapped between those anchors. The engine reads the strings per language
  (English stays the default) and uses Be Vietnam Pro for Vietnamese (Geist has no Vietnamese glyphs).
- **Copy (ours, needs a native review):** "Bạn mở công ty để kinh doanh. Không phải để trực tổng đài." / "Lo khách hàng,
  không phải đi tìm file." / "Lo dự án, không phải chuỗi tin nhắn." / "Gửi link, không phải file đính kèm." /
  "Mọi việc với khách hàng của cả đội trong một nền tảng." / "Bắt đầu chỉ với 1 USD" · "Sau đó 29 USD/tháng cho tối đa 10 người".
- **Names:** Harbor Coffee → Cà Phê Bến Cảng, Nina Park → Ngọc Trần; file names in Vietnamese without accents.
- **Voice:** ElevenLabs eleven_v4, "Kien – Rich, Clear & Authoritative" (northern male), take 1 of 2.
- **Music:** the English cut's "Late Afternoon Loop" is not in the repo. This cut uses Drumee take D (from `films/drumee-ad`)
  as a stand-in; with the loop in `out/src_music.wav`, rebuild the music with `audio_edit.py` and remaster.

```bash
S=../../.claude/skills/motion-reel/scripts
python3 -I build_vi.py              # copy.vi + variants.VI, and out/vi/timeline.merged.json for sfx.py
ffmpeg -i ../drumee-ad/audio-src/music-d.wav -af "atrim=0:17,afade=t=in:d=0.004,afade=t=out:st=16.3:d=0.7" -ar 48000 -ac 2 out/vi/music.wav
ffmpeg -i audio-src/vo-vi-take1.wav -af "adelay=100,apad=whole_dur=17" -ar 48000 -ac 2 out/vi/vo_placed.wav
python3 -I sfx.py out/vi/timeline.merged.json out/vi/sfx.wav
python3 -I $S/master.py out/vi/audio.wav out/vi/music.wav:.9 out/vi/sfx.wav:.6 --vo out/vi/vo_placed.wav:1.6 --duration 17 --ceiling -2
VARIANT=VI SEGS=4 CAPTIONS=0 bash $S/render-all.sh . C12-helpdesk15 vi out/vi/audio.wav S=1080x1080 V=1080x1920
```
