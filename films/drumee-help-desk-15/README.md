# C12 v4: Not a help desk (17.5 s, 9:16)

- Follows Iris's notes and the v3 script. Only the look and motion changed (rules: docs/ads-v4-rules.md).
- Output: out/C12-helpdesk15-v4-916.mp4 (−14.2 LUFS)
- VO: Jon (7 Dec take). Music: Late Afternoon Loop.

## Every word on screen, and where it comes from
- **"You started a business." / "Not a help desk."**: script first frame and the VO
- **"Run clients, not file hunts." / "Projects, not reply chains."**: script and the VO
- **"Send links, not attachments."**: Iris, script and the VO
- **"Run your team's client work in one workspace."**: script and the VO
- **"Start for US$1" / "Then US$29/month for up to 10 people"**: Iris's end card
- **"Harbor Coffee", "Nina Park"**: Iris
- **"Link share", "Link expires", "Download", "View only", "Access", "Revoke anytime"**: the landing-page share card
- **"Get link"**: the product's share panel (landing-page screenshot)
- **"Create task", "To do"**: product labels (allowed in the rules)
- **Word wall**: pieces of the lines above only
- **Everything else in the app** (messages, file names, times, task titles, the expiry value): grey skeleton lines, no text

## Changes from v3
- Removed the four chat messages in the hook.
- All invented app text is now skeleton lines. Other people are shown as initials only.
- The share button is now the product's own "Get link", and the link field appears after the click.
- **Each line shows in full right away**, and the strike lands on the spoken word, so every line can be read.
- **Line changes**: one upward move. The old line speeds up and fades as the new one rises, with no overlap.
- **Hook**: a slow camera push, so the opening is never still.
- **Ending**: the end card is settled from about 14.8 s and holds until 17.5 s.

## Build
```bash
python3 -I audio_edit.py out/src_music.wav out/vo.wav out/music.wav out/vo_placed.wav
python3 -I sfx.py timeline.json out/sfx.wav
python3 -I $S/scripts/master.py out/audio.wav out/music.wav:.9 out/sfx.wav:.6 --vo out/vo_placed.wav:1.6 --duration 17.5 --ceiling -2
SEGS=2 CAPTIONS=0 bash $S/scripts/render-all.sh . C12-helpdesk15 en out/audio.wav V=1080x1920
```
