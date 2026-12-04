# C08 "Which one is final?" (9:16 seamless loop, 8.0 s)

Meta Reels / Stories loop for the Team US$1 campaign, agency audience.

**Concept.** Every agency has a folder of `Proposal_v2_final.docx`, `Budget_FINAL(1).xlsx`, `Pitch_v4_USE-THIS.pptx`. A white file
card scrolls through those copies one per beat; each copy that lands in focus gets a "final?" tag, so the question never resolves.
The fixed copy gives the real fix: Drumee co-edits the one file in the browser, so there are no copies to choose from.

- Hook: "Which one / is final?" (December plan v6, agency pain "which version is final?")
- Answer: "Co-edit Word, Excel and PowerPoint files in the browser." (plan v6, approved C08 answer, verbatim)
- Lockup: official Drumee wordmark and "Start for $1 →" pill on one line; every element shares one left edge
- Look: drumee.com light paper + lavender, indigo accents, dot grid (deliberately unlike C03's dark ground)
- Music: ElevenLabs "Open Loop" (user-generated for C08, 120 BPM), bars 3–6 cut into a seamless 8 s loop by `loop_music.py`.
  Paper ticks and "final?" pops come from `music.py` (its own score is no longer used: marimba was too close to earlier ads).

## Build
```bash
python3 -I music.py timeline.json /tmp/score.wav out/sfx.wav          # sfx only
python3 -I loop_music.py timeline.json <Open_Loop.wav> out/music.wav 4.0
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.35 --duration 8.0 --ceiling -4 --loop
SEGS=3 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-whichfinal en out/audio.wav V=1080x1920
```
Output `out/C08-whichfinal-916.mp4`: −14.1 LUFS, −1.5 dBFS peak, BT.709, QA clean, loop seam SSIM 0.993, audio wrap click-free.
