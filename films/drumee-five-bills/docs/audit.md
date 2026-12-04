# Audit: C04 "Five tools. Five bills." 9:16 (render of 4 Dec 2026)

Method: my own measurements (motion-reel gates, timing, audio, sync) plus an independent reviewer who judged only the rendered
frames against drumee.com, drumee.com/pricing (fetched live), the hero video, the landing page and the December plan. Every
reviewer claim below was re-checked on frames; where I disagree, it says so.

**Verdict: not ready to spend on yet.** The idea, the specs and the copy hold up. One business blocker, one funnel blocker and
four craft fixes stand between this and a launchable ad.

## 1. Brand
| Check | Result |
|---|---|
| Colours | Pass. Tile gradients sampled from the drumee.com hero video; ink #0B0A21, indigo #433CC5 / #5950FF, lavender from the site. Tasks green is approximated (not cleanly sampled). |
| Type | Pass. Geist + Geist Mono, the site's own files. |
| Icons | Pass. Same line-icon family as the hero tiles (the Docs icon matches the hero frame exactly). |
| Logo | Needs sign-off. The end card uses an all-white wordmark made from the official SVG. On dark it reads, but there's no official reversed wordmark in the files. Ask the brand owner, or use an indigo mark with white letters. |
| Ground | Deliberate deviation. drumee.com is mostly light; the ad is on Drumee ink. Drumee's own landing-page illustrations use dark grounds, so it is in-family, but it's a choice to confirm. |
| Product screen | Real Drumee image from the landing page, but it shows template text ("Org-name", "Workspace-name", "Folders-name") and is too small to read on a phone. |
| Look vs reference | Risk. The tile → pill → check → logo resolve is close to the Assembly ad. The tile grammar also exists in Drumee's own hero ("6 tools → 1 workspace"), so it's defensible, but the end sequence should be made more Drumee-specific. |

## 2. Motion workflow (motion-reel)
| Gate / rule | Result |
|---|---|
| Engine: one pure draw(t), springs, no randomness | Pass. Determinism check passed, static lint clean. |
| Safe box (Meta Reels: top 14 %, bottom 35 %, right rail) + text check | Pass. Clean: nothing clipped, unsafe, under 22 px or low-contrast. |
| QA: colour tags, audio track, decode, frame 0, flashes, corners | Pass. |
| Loudness | −14.2 LUFS pass. **True peak −0.2 dBTP: fail** (spec ≤ −1 dBTP). |
| Sync | SFX lead picture by ~10 ms on every event (good); the logo boop is 40 ms late (fix). |
| Stillness before the hit | Pass. 0.55 s, sound drops ~15 dB, loudest moment right after the merge. |
| Reading holds | **Fail ×2.** "One price for the whole team." 1.57 s (needs 1.96). "Talk about the file next to the file." 2.12 s (needs 2.43). |
| Banned: text overlapping during swaps / broken frames | **Fail.** 4.5 s: green and orange tiles dissolve into a brown smear with doubled labels. 10.0–10.3 s: the screen vanishes and leaves an empty lavender slab. 11.6–11.9 s: the logo builds over the fading check, and a dark ghost circle remains. |
| G2 style guide, G4 shot list, G5 review log, G6 draft | Skipped as files (analysis was done in chat). Add them. |
| **Hook gate (three materially different openings)** | **Not done.** Only one hook was built. The plan already names C03 and C01 as the next hooks. |

## 3. Meta readiness
| Check | Result |
|---|---|
| Specs | 1080×1920, 30 fps, H.264 BT.709, AAC 48 kHz, 15.5 s. Pass. Export at 8–10 Mbps (it's 1.3 Mbps now) so Meta's re-encode doesn't soften text. |
| Frame 0 / thumbnail | Pass: headline + tile at frame 0. |
| **Claim: "One price for the whole team."** | **BLOCKER (business).** drumee.com/pricing: Team $29/mo "up to 5 members". Landing page: "up to 10 people". ICP: 5–25-person firms. A 20-person agency reads "whole team" and hits a cap. The plan itself says no member claim until Billing confirms. The line is verbatim from the landing page, so the page carries the same risk. |
| **Message match** | **BLOCKER (funnel).** The plan says page H1 = ad hook (`?v=`). Page H1 is "Run your team's client work in one workspace.", not "Five tools. Five bills." Needs the `?v=fivetools` page variant. |
| Headline on the end card | Fix. "Five tools. Five bills." stays above the Drumee logo and the offer, so the end card reads as "Drumee = five bills". Swap it after the merge, ideally to the page H1 (that also strengthens message match). |
| Brand visibility | Fix. The first clear Drumee cue lands at 6.1 s; Meta recommends branding early. Put the mark in the first 2 s (e.g. the eyebrow becomes the logo). |
| Small text at phone size | Fix. Eyebrow, `per seat`, job labels and the December chip are legal (≥ 22 px) but tiny at 360 px. Raise to 30–36 px; the deadline chip carries urgency. |
| Currency | Fix. "Start for $1" next to "US$1" (both verbatim from the page). For PH/MY use "US$1" in the ad. |
| Policy | Pass. No competitor names, no personal attributes, renewal price disclosed. |

## 4. Reviewer points I disagree with
- "Bottom 40 % empty": the bottom 35 % is Reels UI (caption, CTA button), so content is kept out on purpose; only ~5 % is truly free.
- "Upscaled product image": the image is downscaled (1478 px → ~900 px); the softness is low bitrate + small UI.
- "Tasks / Meetings are off-message": the page subhead says "Files, chat, tasks and meetings". A Client-sharing tile is still worth testing (it's the agency differentiator).

## 5. Fix list, in order
1. Billing confirms the Team member limit; pricing page and landing page agree; then decide the offer line (with or without "up to N").
2. Build the `?v=fivetools` landing variant with H1 "Five tools. Five bills."
3. Swap the headline after the merge (to the page H1), brand mark in the first 2 s.
4. Fix the three broken transitions (scale-through instead of cross-blur; screen exits with its card; check clears before the logo builds).
5. Lengthen the two short holds (+0.9 s total) or re-time around the voice-over.
6. Bigger small type; "Start for US$1"; replace the template-text screen with a populated one, cropped to file + chat.
7. Audio: true peak ≤ −1 dBTP, boop on time; then swap in the ElevenLabs music / voice.
8. Hook gate: render C03 "Every hire, another bill." and C01 "Feedback everywhere?" openings as variants.
