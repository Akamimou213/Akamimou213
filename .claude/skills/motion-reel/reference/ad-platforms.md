# Ad platforms: Google + Meta video specs and safe zones

Checked 2026-12-13. Platforms change these often: re-check the sources before a delivery and update this file with the date.

## Safe zones (keep text, logo, product and CTA inside)

Fractions of the frame, as `TL.safe` takes them (`l`, `r`, `t`, `b` = margin kept clear on each side).

| Placement | Frame | l | r | t | b | Source |
|---|---|---|---|---|---|---|
| YouTube vertical (Shorts, vertical in-stream / in-feed) | 1080×1920 | .044 (48 px) | .178 (192 px) | .150 (288 px) | .350 (672 px) | Google "Universal Video Ad Safe Zones" PDF |
| YouTube square | 1080×1080 | .044 (48) | .178 (192) | .142 (153: 48 + a 105 px notch at top right, 546 px wide) | .361 (390) | same |
| YouTube horizontal (in-stream, TV/desktop/mobile) | 1920×1080 | .020 (38) | .079 (152) | .154 (166) | .312 (337) | same; the real zone is a cross shape: 38 px top in the centre, 143 px bottom in the centre. The rectangle here is the conservative core |
| Meta Reels + Stories (one unified 9:16 zone since 2026) | 1080×1920 | .06 | .06 | .14 | .35 (.20–.35; .40 with disclaimers) | third-party summaries of Meta's guidance; Meta's Help Center shows the zone as an overlay in Ads Manager, not as numbers. Confirm with the Ads Manager safe-zone guardrail |
| Meta Feed 4:5 / 1:1 | 1080×1350 / 1080×1080 | small; no overlay on the video in feed | | | | keep ~5 % margins for crops |
| **Google + Meta, one 9:16 file for both** | 1080×1920 | **.06** | **.178** | **.15** | **.35** | strictest union of the two rows above. Content box 823×960 px at x 65–888, y 288–1248: centre text on the box, not the frame |

Google's PDF overlays: https://services.google.com/fh/files/misc/universalsafezones-youtube.pdf (and `.../helpcenter/ytadsafezones.pdf`).
Its note: zones work "for the vast majority of devices", with no guarantee for every model.

## Formats and lengths

| Platform / campaign | Ratios | Pixels | Length | Notes |
|---|---|---|---|---|
| Meta Reels, Stories (FB + IG) | 9:16 | 1080×1920 (1440×2560 accepted) | < 90 s for Reels ads; 6–15 s common | MP4/MOV, H.264, AAC. Taller phones may zoom the creative and crop outside the zone |
| Meta Feed | 4:5 (preferred over 1:1 since 2026), 1:1 | 1080×1350, 1080×1080 | 1 s – 241 min; 15 s or less recommended | sound-off by default: captions or type that carries the message |
| Google Demand Gen | 16:9, 1:1, 4:5, 9:16 | 1920×1080, 1080×1080, 1080×1350, 1080×1920 | min 5 s; < 10 s won't serve on YouTube in-stream; > 15 s recommended for reach | videos must be uploaded to YouTube first (unlisted is fine); 1–5 videos per ad |
| Google Performance Max | 16:9, 1:1, 9:16 | as above | ≥ 10 s; Shorts needs one vertical video of 10–60 s | if no video is supplied Google auto-generates one from the images: supply your own |
| YouTube skippable in-stream | 16:9 (vertical and square serve too) | 1920×1080 | skip button after 5 s | brand and promise inside the first 5 s |
| YouTube bumper | 16:9 | 1920×1080 | ≤ 6 s, non-skippable | a separate cut, not a trim of the 15 s |

Sources: support.google.com/google-ads/answer/17141078 (Demand Gen video), /14528532 (PMax video), /16041697 (Shorts ads);
developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads; billo.app/blog/meta-ads-safe-zones (2026 unified zone).

## Delivery matrix (one timeline → one ad pack)

| File | Use it for |
|---|---|
| `<name>-<lang>-<variant>-V.mp4` (9:16) | Meta Reels + Stories, YouTube Shorts, Demand Gen vertical, PMax vertical |
| `…-P.mp4` (4:5) | Meta Feed (FB + IG), Demand Gen 4:5 |
| `…-S.mp4` (1:1) | Meta Feed fallback, Demand Gen square, PMax square |
| `…-L.mp4` (16:9) | YouTube in-stream, Demand Gen horizontal, PMax horizontal, Meta in-stream |

Per file: H.264 yuv420p BT.709, AAC 48 kHz stereo (always an audio track), +faststart, ≤ 4 GB for Meta. Plus a poster per
ratio that reads at 200 px wide.

## Policy flags to raise, not decide
- **Claims:** performance numbers ("cut costs 48 %") need substantiation (FTC in the US, UCPD in the EU). Unverifiable site stats stay out.
- **Competitor names or logos:** comparative advertising is allowed in the EU only under strict conditions, and both platforms
  review trademark use. Default: show the category ("6 tools"), not the brands.
- **Offers with an end date** (e.g. "First month $1, ends 31 Dec"): put the end date in the ad or the landing page, and stop
  the campaign when it expires.
- **Endorsements:** customer logos and testimonials only with permission and real data.
