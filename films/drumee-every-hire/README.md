# Drumee C03 "Every hire, another bill." (9:16 Meta ad, 15.5 s)

Replaces C04 as the master. The pain is per-seat pricing: every hire raises the bill. Drumee's answer is the landing page's own:
one team, one price, not per seat. Send to the Team US$1 landing page (ideally a `?v=everyhire` variant whose H1 is the hook).

| t (s) | Beat | On screen |
|---|---|---|
| 0 | Hook (frame 0 is a picture) | White Drumee wordmark top left + outlined pill "$1 first month · ends 31 Dec" top right (the brand's static-ad layout). "Every hire, another bill." / "Each one charges per person." Designer tile, `+1 seat`, badge `1 seat` |
| 1.1–4.4 | The pile | Copywriter, Account manager, Developer, Freelancer land on the beat; each earlier hire drops into the stack; badge → `5 seats` |
| 5.6–6.1 | Stillness | Nothing moves; the music rests |
| 6.1–6.75 | Turn (one hit) | Stack folds into the Drumee tile; the badge keeps `5 seats`, is struck through (6.25–6.5), then flips to `1 price` (6.75); headline → "One team, one price."; "Add a teammate or a freelancer without adding to the bill." |
| 7.2–9.9 | Proof | The tile opens onto the real Drumee screen. The five hires sit in the member strip; four more join on the beat (→ 9 people). The `1 price` badge never moves |
| 10.0 | CTA | The card shrinks into "Start for $1"; "Pay per plan, not per seat." |
| 11.1 | Click → check | |
| 11.7–15.5 | End card | The brand's offer block: big "$1", "first month for your team", "$29/month after · cancel anytime", then "Start for $1" |

At most 9 people are shown: the Team plan covers up to 10 (confirmed 4 Dec 2026), so the "without adding to the bill" proof is true as shown.

Ground: Drumee's static-ad background, sampled: #0C0A22, an #403CB7 glow from the top-right corner, a faint #302E93 bottom left, a 120 px grid at 3 % white.

## Rebuild
```bash
S=.claude/skills/motion-reel; P=films/drumee-every-hire
export CHROMIUM_PATH=/opt/pw-browsers/chromium PLAYWRIGHT_PATH=$PWD/motion-studio/node_modules/playwright
python3 -I $P/sound.py $P/timeline.json $P/out/music-temp.wav $P/out/sfx.wav          # SFX (music-temp is the old scripted score)
python3 -I $P/edit_music.py $P/timeline.json <Warm_Reset.wav> $P/out/music-el.wav      # ElevenLabs track fitted to the grid
python3 -I $S/scripts/master.py $P/out/audio.wav $P/out/music-el.wav:1 $P/out/sfx.wav:.75 --duration 15.5 --ceiling -4
SEGS=4 CAPTIONS=0 bash $S/scripts/render-all.sh $P C03-everyhire en $P/out/audio.wav V=1080x1920
bash $S/scripts/qa.sh $P/out/C03-everyhire-en-nocap-V.mp4 $P/timeline.json
```
`--ceiling -4`: at −3 the AAC encode overshot to +0.3 dBFS; at −4 the delivered file peaks at −3.3 dBFS.

## Real vs ours
- Verbatim: hook (plan C03), "Each one charges per person." (plan), every landing-page line, the CTA, the chip, the price.
- Real assets: Drumee logos, Geist fonts, tile colours sampled from the drumee.com hero, the landing page's product image, the
  ElevenLabs "Warm Reset" track (not committed).
- Ours: the role names (generic agency roles), `+1 seat`, the seat counter, `1 price`, `n people`. No per-seat price is claimed,
  no real people, names or photos.
