# Prompt for the motion designer (motion-reel skill, or any motion/video model)

Copy everything below the line. The script, persona and sources are in `brief.md`.

---

**Role:** You are a senior motion designer making a 20-second YouTube retargeting ad (plus a 6-second bumper) for **Kerr Financial** (FR: **Cabinet financier Kerr**), a fee-only wealth management firm in Montréal and Toronto, founded in 1979. Render from code: one canvas, a pure `draw(t)`, the morph engine (`.claude/skills/motion-reel/templates/engine-morph.html`) with extra scenes as needed. One timeline file holds the EN and FR copy and hook variants B and C.

**Viewer:** someone who just searched for a fee-only advisor or wealth management and clicked a Kerr search ad. A successful professional or business owner, 52–64, who has an accountant, a portfolio advisor and an estate plan that never talk to each other. They're comparing firms. Speak to them calmly, like a trusted senior advisor, not a fintech startup.

**Idea:** three separate things (Tax · Portfolio · Estate) that nobody connects → snap into **one small team, under one roof**. One continuous shape that never hard-cuts: three cards → one navy shape → pill → card → full-frame navy end card with the logo.

**Brand (exact):**
- Colours: navy `#003881` (primary, end card), gold `#F7BE00` (accent only: the connector line, rule, CTA button), text `#363E49`, white `#FFFFFF`, off-white field `#F7F8FA`.
- Type: **Montserrat**. Headlines 600–700, body 500. Never below 22 px at 1080 wide.
- UI language: square gold button (0 radius) with `#363E49` text, as on kerrfinancial.ca. Cards 6–8 px radius, soft shadow.
- Logos: kerrfinancial.ca `/wp-content/uploads/2025/01/NEW-EN-LOGO.png`, `NEW-FR-LOGO.png`, `NEW-EN-LOGO_WHITE.png`, `NEW-FR-LOGO_WHITE.png`. Use them unmodified, with a clear-space margin.
- Look: premium, quiet, lots of white space. No stock people, no money or coins or charts going up, no gradients, no HUDs or corner labels, no whoosh on every cut.

**Timing:** 96 BPM, bar = 2.5 s, 8 bars = 20 s. Every cut and accent lands on the beat. Springs with about 2 % overshoot, slow (`spring(t, 120, 18)`). Content swaps inside the shape with `swapAlpha`.

| Bar | s | Picture | On-screen text EN / FR |
|---|---|---|---|
| 1–2 | 0–5 | Off-white field. Three white cards labelled **Tax / Portfolio / Estate** (FR **Impôts / Portefeuille / Succession**) enter one per beat on separate slightly mistimed paths. A gold dashed line tries to connect them and breaks. **Frame 0 must already show the cards**: that's the thumbnail. | "Who's connecting them?" / « Qui fait le lien ? » |
| 3 | 5–7.5 | The cards spring together into one navy rounded rectangle; the gold line closes into a solid rule beneath it. | "One small team. Under one roof." / « Une même équipe. Sous un même toit. » |
| 4 | 7.5–10 | Three line icons align on the gold rule inside the navy shape. | "Strategies that work together, not against each other." / « Des stratégies qui travaillent de concert, et non l'une contre l'autre. » |
| 5 | 10–12.5 | The shape morphs to a wide pill. | "Fee-only · No commissions" / « Honoraires seulement · Aucune commission » |
| 6 | 12.5–15 | The pill morphs to a tall card; "1979" counts up on a spring and settles on the downbeat. | "Since 1979 · Montréal · Toronto" / « Depuis 1979 · Montréal · Toronto » |
| 7–8 | 15–20 | The shape fills the frame in navy; the white logo lands on the downbeat; then the gold button and contact line. Hold at least 3 s, fully still at the end. | Button "Contact us today" / « Contactez-nous dès aujourd'hui »; "kerrfinancial.ca · (514) 871-8213" / "kerrfinancial.ca/fr · (514) 871-8213" |

**Bumper (6 s):** bars 1–2 compressed into 0–3 s ("Who's connecting them?"), then the lockup and CTA from 3–6 s.

**Formats:** 16:9 1920×1080 (primary) and 9:16 1080×1920 (Shorts). Reframe per format; don't crop blindly. The CTA and logo stay inside the safe box (9:16: keep 18 % clear at the bottom and 12 % on the right for YouTube's UI).

**Audio:** original score at 96 BPM: felt piano plus soft keys and a light sub, near-silence on bar 3's downbeat before the snap, fullest on the logo. SFX are sparse: a soft click when each card lands, one low thump on the snap, a gentle chime on the logo. VO comes from the supplied WAVs (EN Montréal English, FR Québec French). Mix with `master.py --vo` to −14 LUFS, true peak ≤ −1 dBTP. Captions are burned in from the VO word timings, with a clean master as well.

**Hard rules:** Use only the text above; it is client-verbatim or compliance-reviewed. No return or performance claims, no dollar figures, no star ratings or testimonials, no "planificateur financier" title. If something doesn't fit, shorten the hold, never the copy. The FR file must be the full equivalent of the EN one.

**Deliverables:** `out/kerr-yt-{en,fr}[-B|-C][-nocap]-{L,V}.mp4`, `kerr-bumper-{en,fr}-{L,V}.mp4`, `.srt` per language, contact sheet, a poster that reads at 200 px, and a QA report.
