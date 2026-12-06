# C13 "Too many tabs" (9:16, 29.5 s, voice-over)

Meta ad for the Team US$1 campaign, aimed at owners. The grammar comes from the user's reference ad (a SaaS "works wherever you work" spot): browser tabs as the picture of scattered work, plus typed verbs on a gradient card. It's **flipped for Drumee**: the tabs collapse into one workspace tab. All tab names are generic categories, with no third-party UI, logos or brands. The reference's AI framing, stat and stock-people mosaic are not used.

**Look:** warm stone ground, browser chrome, an iridescent violet/aqua/pink card (our gradient), Geist. It differs from C09–C12. The music is the user's ElevenLabs "Bright Line" (synth-pop, 110 BPM); the VO is ElevenLabs Elijah.

| Time | Picture | VO |
|---|---|---|
| 0–3.6 | Browser, one "New tab"; "Your team's work / is everywhere." types into the page | "These days, your team's work is everywhere," |
| 3.6–8.2 | Tabs open on the words (Email, Chat, Files, Video call), then 8 more pile in; the bar squashes and jitters; each tab shows a placeholder page | "email, chat, files, calls, another tab for every client." |
| 9.0–10.6 | The cursor goes looking, clicking tab after tab | "So why make your team go looking?" |
| 11.0–12.8 | Every tab is pulled into one "Lumen Studio" tab (Drumee mark), drumee.com; the real files screen blooms in | "Drumee puts it in one place." |
| 12.8–22.5 | The window shrinks; the verb card types **Find / Chat / Task / Share / One workspace, / One team price.** over real screens: a file outlined → pan to the chat beside it → a message becomes a task → share card, Password → Team card $29/mo | "Find the file, chat right beside it… one team price." |
| 22.5 | Iridescent end card: wordmark, the landing page H1, offer; the wordmark glides down to sit on one line with the CTA, on the music's final hit | "Drumee, run your team's client work in one workspace. Start for $1." |

**Claims:** no AI, no stats, no member count, no other brands; names are fictional.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 29.5 --ceiling -2
SEGS=6 CAPTIONS=0 bash $S/scripts/render-all.sh . C13-toomanytabs en out/audio.wav V=1080x1920
```
The VO timings come from `out/words.en.json` (local whisper tiny.en). "Drumee" was transcribed as "Drumi".
