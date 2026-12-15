# Drumee — motion ad (Google + Meta)

v2: VO-led kinetic cut, 24.5 s, 9:16 1080×1920 60 fps. Built with `.claude/skills/motion-reel`.
Grammar taken from the supplied "Meet Notion" reference: the voice-over is the clock, every word lands as it is spoken,
every noun gets its own picture, ghost exits, fast clicks, no hard cuts.

## Real vs written
- **VO / on-screen copy:** from drumee.com, except "No switching tabs. No scattered tools.", which we wrote.
- **UI strings:** verbatim from Drumee's own hero film (tool names, chat and task labels).
- **Logo, fonts, colours:** Drumee brand kit (`assets/brand`).
- **People:** generic initials only; no real customers or testimonials.
- **Claims:** "Start free" / "Free plan, no credit card" as on drumee.com.

## Audio
- **Voice:** ElevenLabs TTS, model eleven_v4, voice "Sia – Energetic, Confident and Commercial" (take 1 of 2).
  Word times come from the TTS alignment (`audio-src/vo-take1.words.json`).
- **Music:** ElevenLabs Music, instrumental, take D of 4. The 120 BPM track is shifted +0.24 s so its drop lands on "all in one
  workspace" and its outro on the "free" click.
- ElevenLabs flow: "Drumee ad v2 – VO + music".
- **Mix:** VO + music + code-synthesized SFX (`cues.json` from timeline events). Mastered to −14 LUFS with a voice carve.
- Audio media in `audio-src/` is git-ignored; regenerate it in the flow, or ask for the files.

## Rebuild
```bash
S=../../.claude/skills/motion-reel/scripts
node $S/render.cjs . sheet 1080x1920 out/contact-V.png --lang en
SEGS=4 bash $S/render-all.sh . drumee-ad-v2 en out/audio-v2.wav V=1080x1920
bash $S/qa.sh out/drumee-ad-v2-en-V.mp4 timeline.json
```
Edit copy, times and events in `timeline.json`; scenes live in `index.html`.

## Next
After approval: 4:5, 1:1, 16:9 from the same timeline, plus hook variants and a 15 s cut.
