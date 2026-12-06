# C13 "Too many tabs" (9:16, 29.5 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. The grammar comes from the user's reference ad (a SaaS "works wherever you work" spot): browser tabs as the picture of scattered work, plus typed verbs on a gradient card. It's **flipped for Drumee**: the tabs collapse into one workspace tab. All tab names are generic categories, with no third-party UI, logos or brands. The reference's AI framing, stat and stock-people mosaic are not used.

**Look (v2, after review):** the Drumee brand ground from the Drumee 2.0 hero film (near-white, lavender glows, dot grid) with a macOS menu bar and a dock of Drumee-style app tiles; the tab favicons use the same tiles. The old stone ground and iridescent card read as generic, so they're gone. The music is the user's ElevenLabs "Bright Line" (110 BPM); the VO is ElevenLabs Elijah.

**Sync:** every beat is timed to the VO's audio onsets, measured on `out/vo_placed.wav`. Whisper's word times ran 0.15–0.3 s late, which is why v1 felt off.

| Time | Picture | VO |
|---|---|---|
| 0–3.4 | Browser, "New tab"; "Your team's work / is everywhere." types into the page | "These days, your team's work is everywhere," |
| 3.44–8.3 | One tab per word: Email 3.44, Chat 4.20, Files 4.94, Video call 5.60; another, tab, for, every, client (6.50/6.89/7.21/7.40/7.73), then a burst; each tab's dock tile bounces | "email, chat, files, calls, another tab for every client." |
| 8.97–10.4 | The cursor clicks a tab on each syllable | "So why make your team go looking?" |
| 10.91–12.75 | The tab tiles fly out and stack (Chat/Files/Docs/Calls/Tasks/Sharing chips); on "one" they fold into the violet Drumee tile (pulse), the dock folds too; on "place" the tile lands as the "Lumen Studio" tab | "Drumee puts it in one place." |
| 12.75–22.3 | Window shrinks; a full-violet word-wall card, each word on its syllable with the key word bold, over the real screens (file → chat beside it → task → share with Password → Team $29/mo) | "Find the file, chat right beside it… one team price." |
| 22.3 | Lockup (violet tile + wordmark) in orbit rings with tool tiles, landing page H1, offer; the lockup glides into the logo + CTA row | "Drumee, run your team's client work in one workspace. Start for $1." |

**Claims:** no AI, no stats, no member count, no other brands; the names are fictional. The menu bar is shapes only, with no text.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 29.5 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C13-toomanytabs en out/audio.wav V=1080x1920
```
The VO timings come from `out/words.en.json` (local whisper tiny.en). "Drumee" was transcribed as "Drumi".
