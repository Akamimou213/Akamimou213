# C09 "Every question ends with you" (9:16, 12.5 s)

Meta ad for the Team US$1 campaign, aimed at owners of 5–25-person firms. Owner insight (docs/owner-creative-strategy.md): everything that falls between tools lands on the owner. Grammar adapted from the user's lock-screen reference.

| Time | Picture | Copy |
|---|---|---|
| 0–3.4 s | Night lock screen, wordmark and hook on frame 0; six people ask the owner something, one notification per pizzicato beat | "Every question / ends with you." |
| 3.4–3.65 s | Music stops; the pile is sucked into one point | |
| 3.65–5.8 s | On the downbeat it opens into Drumee's notification panel (rebuilt from the product); each question is answered where the work lives | "Files, chat, tasks and meetings / in one workspace." (approved) + offer pill from 4.5 s |
| 5.8–7.9 s | Tabs sort Files / Task / Meeting / Chat on the beat | "Your team finds it / without asking you." |
| 7.9–12.5 s | Night end card; wordmark moves down onto the CTA line; CTA press on the final chord | "Be the owner, / not the help desk." · US$1 first month, then US$29/mo for the team · Start for $1 |

Look: night blue to light Drumee paper and back to night (different from C02 mist/indigo and C08 paper).
Music: user's ElevenLabs tracks, edited by `music_edit.py`: "After the Tension" 0–3.4 s (pizzicato on D), a hard stop, then "Calm After The Rush" bars 1–2 and its last G bar plus the final chord (the D → G splice at 7.94 s is V → I).
Names and companies in the notifications are fictional. No member count, no end date (CMO to confirm the offer date), no stats.

## Build
```bash
python3 -I music_edit.py out/src_tension.wav out/src_release.wav out/music.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.7 --duration 12.5 --ceiling -4
SEGS=4 CAPTIONS=0 bash $S/scripts/render-all.sh . C09-everyquestion en out/audio.wav V=1080x1920
```
Landing variant: `?v=everyquestion`, headline "Every question ends with you."
