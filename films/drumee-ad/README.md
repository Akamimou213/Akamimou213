# Drumee — motion ad (Google + Meta)

v3: VO-led kinetic cut, 24.8 s, 60 fps, in 9:16 (1080×1920) and 1:1 (1080×1080), with two hooks (A and B). Built with `.claude/skills/motion-reel`.
Grammar taken from the supplied "Meet Notion" reference: the voice-over is the clock, every word lands as it is spoken,
every noun gets its own picture, ghost exits, fast clicks, no hard cuts.

## Real vs written
- **VO / on-screen copy:** from drumee.com, except "No switching tabs. No scattered tools.", which we wrote.
- **UI strings:** verbatim from Drumee's own hero film (tool names, chat and task labels).
- **Logo, fonts, colours:** Drumee brand kit (`assets/brand`).
- **People:** generic initials only; no real customers or testimonials.
- **Offer:** "Start for $1", Drumee's current offer (from their own static ad). No free-plan line.
- **Hook A:** "Your team grows. Tools pile up. Work scatters." (from drumee.com).
- **Hook B:** "Your client wants slide 4 changed. Who's updating it?" from Drumee's own static ad. The slide deck, client pin and
  teammate cursors are illustration. Chosen after looking at current Notion, monday.com, ClickUp and Basecamp ads in Motion:
  the strong ones open on one concrete pain.

## Audio
- **Voice:** ElevenLabs TTS, model eleven_v4, voice "Sia – Energetic, Confident and Commercial". Body: take 1 of 2. The tail
  "…Drumee. Start for one dollar." and hook B are separate takes in the same voice, spliced in silences
  (`vo-v3A.wav`, `vo-v3B.wav`). Word times come from the TTS alignment (`audio-src/*.words.json`).
- **Music:** ElevenLabs Music, instrumental, take D of 4. The 120 BPM track is shifted +0.24 s so its drop lands on "all in one
  workspace" and its outro under the end card, as the offer pill pops on "Start".
- ElevenLabs flow: "Drumee ad v2 – VO + music".
- **Mix:** VO + music + code-synthesized SFX (`cues.json` from timeline events). Mastered to −14 LUFS with a voice carve.
- Audio media in `audio-src/` is git-ignored; regenerate it in the flow, or ask for the files.

## Rebuild
```bash
S=../../.claude/skills/motion-reel/scripts
node $S/render.cjs . sheet 1080x1920 out/contact-V.png --lang en
SEGS=4 bash $S/render-all.sh . drumee-ad-v3 en out/v3/audioA.wav V=1080x1920 S=1080x1080
VARIANT=B SEGS=4 bash $S/render-all.sh . drumee-ad-v3 en out/v3/audioB.wav V=1080x1920 S=1080x1080
bash $S/qa.sh out/drumee-ad-v3-en-V.mp4 timeline.json
```
Edit copy, times and events in `timeline.json`; scenes live in `index.html`.

## Next
After approval: 4:5 and 16:9 from the same timeline, a 15 s cut. Test A vs B on cost per signup, not CTR.
