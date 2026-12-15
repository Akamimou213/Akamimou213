# Drumee — motion ad (Google + Meta)

v4: VO-led kinetic cut, 24.8 s, 60 fps, in 9:16 (1080×1920) and 1:1 (1080×1080). Built with `.claude/skills/motion-reel`.
Grammar taken from the supplied "Meet Notion" reference: the voice-over is the clock, every word lands as it is spoken,
every noun gets its own picture, ghost exits, fast clicks, no hard cuts.

## Real vs written
- **VO / on-screen copy:** from drumee.com, except "No switching tabs. No scattered tools.", which we wrote.
- **UI strings:** verbatim from Drumee's own hero film (tool names, chat and task labels).
- **Logo, fonts, colours:** Drumee brand kit (`assets/brand`).
- **People:** generic initials only; no real customers or testimonials.
- **Offer:** "Start for $1", Drumee's current offer (from their own static ad). No free-plan line, no url on the end card.
- **Hook:** "Your team grows. Tools pile up. Work scatters." (from drumee.com). A client-pain hook was tried in v3 and dropped.

## Audio
- **Voice:** ElevenLabs TTS, model eleven_v4, voice "Sia – Energetic, Confident and Commercial". Body: take 1 of 2. The tail
  "…Drumee. Start for one dollar." is a separate take in the same voice, spliced in a silence (`vo-v3A.wav`). Word times come from the TTS alignment (`audio-src/*.words.json`).
- **Music:** ElevenLabs Music, instrumental, take D of 4. The 120 BPM track is shifted +0.24 s so its drop lands on "all in one
  workspace" and its outro under the end card, as the offer pill pops on "Start".
- ElevenLabs flow: "Drumee ad v2 – VO + music".
- **Mix:** VO + music + code-synthesized SFX (`cues.json` from timeline events). Mastered to −14 LUFS with a voice carve.
- Audio media in `audio-src/` is git-ignored; regenerate it in the flow, or ask for the files.

## Rebuild
```bash
S=../../.claude/skills/motion-reel/scripts
node $S/render.cjs . sheet 1080x1920 out/contact-V.png --lang en
SEGS=4 bash $S/render-all.sh . drumee-ad-v4 en out/v4/audio.wav V=1080x1920 S=1080x1080
bash $S/qa.sh out/drumee-ad-v4-en-V.mp4 timeline.json
```
Edit copy, times and events in `timeline.json`; scenes live in `index.html`.

## Vietnamese cut (`--lang vi --variant VI`)
Same film for the Vietnam test with a Vietnamese landing page: Vietnamese voice, on-screen copy, product UI, CTA and font.
24.0 s, 9:16 and 1:1: `out/drumee-ad-v4-vi-VI-{V,S}.mp4`.
- **Copy:** written as Vietnamese ad copy for a business owner seeing the ad cold, not translated word for word
  ("Phần mềm chồng chất. Công việc rối tung. Đã có Drumee." …). **Needs a native-speaker review** before spend,
  ideally checked against the wording on the Vietnamese landing page.
- **Offer:** "Bắt đầu chỉ với $1" on screen, "một đô la" in the voice. Confirm the Vietnamese landing page also shows $1 (not VND).
- **UI:** the product screens are shown in Vietnamese (names Minh Lê, Thảo, Tuấn). This is a mock-up of a localized Drumee;
  if the app has no Vietnamese interface, say so or keep the UI in English.
- **Voice:** ElevenLabs eleven_v4, voice "Mia – Bold, Clear & Professional" (southern, advertising), take 2 of 2;
  Whisper hears every line correctly, "Drumee" as "Droomy". Alternative voice for a northern read: "Quỳnh Châu – Vietnamese Ads & Reviews".
- **Font:** Be Vietnam Pro (SIL OFL, `assets/fonts/BeVietnamPro-OFL.txt`); Geist has no Vietnamese glyphs.
- **Timing:** `build_vi.py` writes `copy.vi` and `variants.VI`. It re-anchors every English event to the same key word in
  the Vietnamese voice. The music is take D with its first bar played twice, so the drop still lands on "tất cả".

```bash
S=../../.claude/skills/motion-reel/scripts
python3 -I build_vi.py              # copy.vi + variants.VI from the English timeline, and out/vi/music.wav
ffmpeg -i audio-src/vo-vi-take2.wav -af "adelay=160,apad=whole_dur=24.0" -ar 48000 -ac 1 out/vi/vo.wav
python3 -I $S/cues.py timeline.json out/vi/cues.json vi VI && node $S/sfx.mjs out/vi/cues.json out/vi/sfx.wav
python3 -I $S/master.py out/vi/audio.wav out/vi/music.wav:0.55 out/vi/sfx.wav:0.5 --vo out/vi/vo.wav:1.0 --duration 24.0
VARIANT=VI SEGS=4 bash $S/render-all.sh . drumee-ad-v4 vi out/vi/audio.wav V=1080x1920 S=1080x1080
```

## Next
After approval: 4:5 and 16:9 from the same timeline, a 15 s cut. Judge on cost per signup, not CTR.
