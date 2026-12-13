# Assets: Drumee ad

Captured 2026-12-13 from https://drumee.com/ with `scripts/capture.cjs` (screens/, fonts/, brand/, site.json; screens and
fonts git-ignored) plus files supplied by the client.

## Used
| What | Source | How |
|---|---|---|
| Mascot | `brand/logo_base.svg` (site) | body path drawn as a vector in the engine; eyes drawn separately so it can blink |
| Wordmark | `brand/logo-1.svg` (site) → `brand/wordmark-ink.svg` | fill recoloured to ink `#0B0A21` |
| Font | Geist variable (`fonts/geist-latin-wght-normal-*.woff2`, the site's own file, OFL) | all type |
| Palette | site tokens: `#433CC5`, `#5950FF`, `#0B0A21`, `#E4E3FF`, `#BEBBFF`; hero film UI colours sampled from frames | `timeline.json` palette |
| UI moments | Drumee hero film (`refs/hero_desktop_h264-*.mp4`), 0:08–0:16, 0:22–0:24, 0:30–0:36 | redrawn as vectors, every string verbatim (`timeline.json` ui) |
| Copy | drumee.com headings and paragraphs (`site.json`) | `timeline.json` copy + sources |

## Supplied by the client (kept for reference, `kit/`)
mascot PNG, white wordmark, white lockup, dark 16:9 and light 1:1 gradient backgrounds with @DrumeeOS. Not drawn in v1: the
vector mascot and SVG wordmark are sharper at every size; the backgrounds are a direction for the 1:1 / 16:9 versions.

## Real interactions the cursor performs
- Drags a file into the chat (hero film 0:08).
- Clicks "Create task" in the message toolbar (hero film 0:14–0:15).
- Flips "Require 2-step verification" (hero film 0:22–0:23).
- Presses "Start free".

## Deliberately unused
- **Stats** ("50+ Teams", "4,000+ Users", "10M+ Files", 99.99 %, 78 %, 75 %): the page's text and its rendered counters disagree
  (78.93 % / 62 % / 59 %), so none is verifiable. Performance claims also need substantiation for ads.
- **Testimonials** (Northstack Digital, Brightlane Studio, Pixelcraft Labs): names and figures can't be verified.
- **"First month: $1" offer** (code TEAM1, ends 31 December 2026): real, but expires 18 days after capture. Possible CTA variant if
  the campaign runs before then.
- **Partner logos** (OVHcloud, Huawei, MariaDB, eurooffice, JointJS, GoJS) and customer logos (Eldora, Originae, Eza): logos imply
  endorsement; not used without the owners' permission.
- **People's photos** in the hero film: avatars become initials.
- **Notion reference**: grammar only; no frames, logos or copy.
