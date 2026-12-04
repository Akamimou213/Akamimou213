# C02 "Still emailing attachments?" (9:16, 23.4 s)

Meta ad for the Team US$1 campaign. Audience: whoever buys, the owner or team lead of a 5–25-person client-service firm
(agency, consultancy, accounting, studio), per the December plan's buyer definition. Grammar adapted from the user's reference.

| Time | Scene | Copy (source) |
|---|---|---|
| 0–2.4 s | Drumee wordmark + hook over an inbox full of attachments | "Still emailing attachments?" (C02 hook) |
| 2.4–6 s | The inbox bursts into floating mail cards; cursor clicks "Which file is the latest?" | (same) |
| 6–9.8 s | A Drumee-indigo wave rises with the answer | "Each client gets one workspace with files, chat, tasks and meetings." (C02 answer) |
| 9.8–14.4 s | Real Drumee share panel: Secure, tick "Can Chat", Get link | "Give clients view-only or chat access." (C05 answer) |
| 14.4–19.6 s | Hero-video chat rebuilt: file dropped in, feedback under it, Create task -> To-do card | "The file, the feedback and the next task." (C01 answer) |
| 19.6–23.4 s | End card | "Share on your terms." (plan masthead) · Start for $1 · First month US$1, then US$29/mo |

Look: cold grey email world, then full Drumee indigo (different from C03 dark and C08 light paper).
Music: ElevenLabs "Warm Lift" (from docs/elevenlabs-music-prompt.md), used from 0 s: its re-entry hit lands at 6.02 s on the wave, its final chord at 19.24 s as the chat window leaves for the end card; `sfx.py` carries every picture event.

## Build
```bash
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav [out/music.wav:1] out/sfx.wav:1 --duration 23.4 --ceiling -4
SEGS=4 CAPTIONS=0 bash $S/scripts/render-all.sh . C02-attachments en out/audio.wav V=1080x1920
```
