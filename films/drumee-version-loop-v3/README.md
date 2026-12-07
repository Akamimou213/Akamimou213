# C08 v4: Which one is final? (8 s seamless loop, 9:16, music only)

- Look: the homepage hero film (white, lilac glows + dot grid, native file card, icon + wordmark lockup)
- Motion: the list steps on beats 1–3 of each bar and holds on beat 4, so it goes three steps, then a pause. The "final?" tag moves to the file in focus.

## Every readable word on screen, with its source
- "Which one / is final?": v3 script, first frame
- "Harbor Coffee": Iris (Harbor Coffee / Nina Park, to match the statics)
- "Proposal_v2_final.docx", "Proposal_FINAL(1).docx", "Proposal_USE-THIS.docx": v3 script file names, with .docx (Iris: Word only)
- "final?": v3 script ("A final? tag jumps from file to file")
- "Co-edit Word files in the browser." / "One version for the team.": Iris
- "US$1 first month, then US$29/month for up to 10 people": Iris / v3 price line
- "Start for US$1": v3 CTA
- "drumee": official wordmark

## Build
```bash
python3 -I music.py timeline.json /tmp/score.wav out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.35 --duration 8.0 --ceiling -4 --loop
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-whichfinal-v4 en out/audio.wav V=1080x1920
```
- Output: out/C08-whichfinal-v4-916.mp4
- −14.1 LUFS; loop seam SSIM 0.993; QA clean; corners clean
