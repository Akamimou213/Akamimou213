# C08 "Which one is final?" (9:16 seamless loop, 8.0 s)

Meta Reels / Stories loop for the Team US$1 campaign, agency audience.

**Concept.** Every agency has a folder of `Proposal_v2_final.docx`, `Budget_FINAL(1).xlsx`, `Pitch_v4_USE-THIS.pptx`. A white file
card scrolls through those copies one per beat; each copy that lands in focus gets a "final?" tag, so the question never resolves.
The fixed copy gives the real fix: Drumee co-edits the one file in the browser, so there are no copies to choose from.

- Hook: "Which one / is final?" (December plan v6, agency pain "which version is final?")
- Answer: "Co-edit Word, Excel and PowerPoint files in the browser." (plan v6, approved C08 answer, verbatim)
- Lockup: official Drumee wordmark and "Start for $1 →" pill on one line; every element shares one left edge
- Look: drumee.com light paper + lavender, indigo accents, dot grid (deliberately unlike C03's dark ground)
- Music: original, `music.py` (120 BPM, F major marimba loop; a bell motif rises every bar like a question). Not reused from C03.

## Build
```bash
python3 -I music.py timeline.json out/music.wav out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.5 --duration 8.0 --ceiling -4 --loop
SEGS=3 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-whichfinal en out/audio.wav V=1080x1920
```
Output `out/C08-whichfinal-916.mp4`: −14.1 LUFS, −3.9 dBFS peak, BT.709, QA clean, loop seam SSIM 0.993, audio wrap click-free.
