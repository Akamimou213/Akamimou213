# C08 v5: Which one is final? (8 s seamless loop, 9:16, music only)

- Look: the homepage hero film (docs/hero-style.md): white, lilac glows, centred one-idea screens, the Docs-blue app tile with a label pill, named live cursors, icon + wordmark
- v5 change (user, 7 Dec: "too much text in one place"): the copy is spread over time
  - 0–4.0 s, the problem: "Which one is final?" with copies of the proposal ticking past and a "final?" tag on each. Nothing else on screen.
  - 4.0 s, the fix: on the bar's downbeat the file card shrinks into ONE Docs-blue tile ("• Proposal.docx" pill), and the headline answers.
  - 4.0–7.5 s, the answer: "One version for the team." Three co-editors' live cursors (NP, PR, AL) work on the same file, one move per beat. Then "Co-edit Word files in the browser.", a "US$1 first month" chip above the CTA row, logo + "Start for US$1", and the rest of the price under it.
  - 7.5–8 s: the file splits back into copies, and the loop starts again.

## Every readable word on screen, with its source
- "Which one / is final?": v3 script, first frame
- "Harbor Coffee": Iris
- "Proposal_v2_final.docx", "Proposal_FINAL(1).docx", "Proposal_USE-THIS.docx": v3 script names (.docx: Iris, Word only)
- "final?": v3 script
- "One version / for the team.": Iris ("One version for the team.")
- "Proposal.docx": the script's proposal, shown as the one shared file
- "Co-edit Word files in the browser.": Iris
- "US$1 first month" (chip) + "then US$29/month for up to 10 people": Iris / v3 price line, split in two
- "Start for US$1": v3 CTA
- NP, PR, AL: cursor initials only
- No grey skeleton bars anywhere
- "drumee": official wordmark

## Build
```bash
python3 -I music.py timeline.json /tmp/score.wav out/sfx.wav     # sfx only (score unused)
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:1 out/sfx.wav:.35 --duration 8.0 --ceiling -4 --loop
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C08-whichfinal-v5 en out/audio.wav V=1080x1920
```
- Output: out/C08-whichfinal-v5-916.mp4
- −14.1 LUFS; loop seam SSIM 0.993; text check, motion QA and corners clean
