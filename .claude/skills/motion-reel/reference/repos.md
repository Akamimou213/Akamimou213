# Related repos, engines and tools (vetted 2026-10-10)

Every repo below was shallow-cloned and read; **none was installed or executed**. Licence = the repo's licence file; "last
commit" = the clone's HEAD date. Stars weren't available. Re-check before installing anything: third-party skills are
instructions your agent will follow with your permissions.

Verdicts: **borrow** = ideas taken into this skill (see `craft.md`); **companion** = worth installing next to this skill for
the case named; **skip** = nothing we lack, or conflicts with the house rules.

## Motion skills

| Repo | What it is | Licence · last commit | Verdict |
|---|---|---|---|
| [whaleyxbt/claude-motion](https://github.com/whaleyxbt/claude-motion) | Remotion motion design + review loop + stdlib SFX engine + canvas/three.js sim capture | MIT · 2026-10-09 | **borrow** (reading holds, frame-0 rule, SFX mapping, sustain-not-gain mastering). Companion only for 3D/simulation pieces; its sims ship a HUD and a watermark default |
| [howseen-ai/claude-motion-design](https://github.com/howseen-ai/claude-motion-design) | One large skill, same architecture as ours (HTML seek(t) → Playwright → ffmpeg) | MIT · 2026-10-02 | **borrow** heavily (flash/pop detector, loop velocity, capture hygiene, caption/VO specs, BT.709). Don't install: personal paths, scripts that fetch from the network (21st.dev, Mixkit scraping), rebuilds UI, stock music |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | 13 prose skills for launch videos, rendering via HyperFrames | MIT · 2026-09-30 | **borrow** (silent AAC track, encode gate, loop rotation, `willReadFrequently`, "stranger knows it by second 4"). Skip install |
| [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) | Remotion motion-graphics editor with SFX/music generators | MIT · 2026-08-12 | **skip** (generic; mandates fade+translate+scale on every entrance and pads; claims determinism but uses `Math.random`). Took: SFX 2–3 frames early |
| [t3knobox/klik-anim-skill-creation](https://github.com/t3knobox/klik-anim-skill-creation) | Remotion element craft, camera dial, method + motion measuring scripts | **no licence** (all rights reserved) · 2026-08-07 | **borrow ideas only**, nothing copied (duration bands, reading-hold arithmetic, moving-text cap, device ledger, rest-ratio measurement). Not a companion: unlicensed, Remotion, token-heavy |
| [Sunwood-ai-labs/hyperframes-motion-reel-skill](https://github.com/Sunwood-ai-labs/hyperframes-motion-reel-skill) | One Japanese showreel prompt for HyperFrames | MIT · 2026-09-30 | **skip** (thin; tells the agent to invent the copy) |
| [AbubakrChan/product-launch-motion](https://github.com/AbubakrChan/product-launch-motion) | VO-led SaaS launch films on HyperFrames/GSAP: 10 laws, 34 traps, scripts, evals | MIT · 2026-08-27 | **borrow** (VO-first word-locked cues, captions + SRT + clean master, right-rail safe area, SFX envelope levelling) + **companion** for narrated 20–90 s launch films in HTML/GSAP. Allows "faithful" UI rebuilds: we don't |
| [cth9191/animate](https://github.com/cth9191/animate) | Illustrated procedural canvas animation (cut paper, riso, pixel…) with 17 tools | MIT · 2026-10-05 | **borrow** (text-bounds probe → `render.cjs text`; payoff loudness/silence arc; VO pacing) + **companion** for illustrated explainers with no product UI. Ships pads/drones; installs Playwright globally |
| [iart-ai/motion-design-skills](https://github.com/iart-ai/motion-design-skills) | 9 prose skills: principles, colour, composition, beat-sync, logos, Remotion, AE | MIT · 2026-06-22 | **borrow** (OKLab mixing, BT.709 tagging, phrase cutting + pacing arc, J/L-cuts, right rail, logo settle on the sound-logo peak) |
| [nateherkai/hyperframes-student-kit](https://github.com/nateherkai/hyperframes-student-kit) | Talking-head → reels/ads kit on HyperFrames: 15 skills, ~25 scripts, 406 card templates | MIT · 2026-09-28 | **borrow** (caption styling, hook gate, stamp/payoff timing, open-loop ledger, dead-gap validator) + **companion** only for editing real talking-head/UGC footage. Skip its HUD/showreel skills; optional scripts upload to third parties (ElevenLabs, a kie proxy domain) |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | UI micro-interaction motion principles (markdown only) | MIT · 2026-05-18 | **skip** (UI-focused; useful tables already covered). Took: distance → duration scaling |
| [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | Link list + 5 short skills routing to generative video models | CC0 · 2026-10-02 | **skip** (thin; routes to generated video) |
| [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics) | One-shape morph B-roll timed to a talking head's SRT; SAM 2.1 segmentation | MIT · 2026-10-05 | **borrow** (cutaway rules, ProRes 4444 alpha overlays, before/after compare page, SRT timing caveat). `object-separation` is a companion when you need a subject matte |
| [199-biotechnologies/motion-dev-animations-skill](https://github.com/199-biotechnologies/motion-dev-animations-skill) | Motion.dev guidance for React/Svelte UI | MIT · 2026-03-30 | **skip** (web UI, not video; spring maths errors; fade-in defaults) |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | Official Remotion agent skills (12) | no licence file; generated from the Remotion monorepo (Remotion licence applies) · 2026-10-07 | **borrow** (type ladder, log-space scale, fixed map plate, VO sets scene length). Companion if the team is on Remotion and licensed. Its SFX docs stream meme sounds from URLs: don't |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) skills | 21 published + internal doctrine skills for HyperFrames | Apache-2.0 · 2026-10-10 | **borrow** heavily (caption grouping/rail, voice carve, vector law, stillness before climax, persistence-based QA severity, static determinism lint). Companion for captioning/recutting existing footage — install pinned with `HYPERFRAMES_NO_TELEMETRY=1` and tell the agent not to send its post-render feedback reports |

## From the Beyond Media motion library (vetted 2026-10-30)

[beyond-media.ai/motion-library](https://beyond-media.ai/motion-library) is a curated feed of ~2,300 X posts of things built
with Claude (~920 motion, animation and explainer pieces; ~500 with full prompts). Prompts were read as data; ideas adopted are
listed in `lessons.md`. The motion repos it links were shallow-cloned and read, not installed or run:

| Repo | What it is | Licence · last commit | Verdict |
|---|---|---|---|
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 66 film styles made in code (watercolour, ink wash, cel, CRT, paper pop-up, brick toy…), each with a demo, plus a render/voice/score/foley core | MIT code, CC BY 4.0 demos · 2026-10-29 | **borrow** (grain in ffmpeg not the page, TTS read-back, bass balance, stepped poses with a smooth camera, one world→screen function). Candidate **companion** for stylised films with no product UI; not installed: its setup downloads sample packs and models, and Chinese TTS needs an online service |
| [Mort1d/motion-graphics-skills](https://github.com/Mort1d/motion-graphics-skills) | One large skill with the same architecture as ours (HTML scenes, headless Chrome, subframe blur, scored per film) | MIT · 2026-09-30 | **borrow** (counter on frame time, AAC peak re-measure, default-score sameness, glyph fallback). Skip install: overlaps this skill |
| [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) | Business commercials with AI-generated footage, GSAP and Three.js, judged by an independent-critic loop | MIT · 2026-10-14 | **borrow** (fresh critic each round verifying the last list; carried objects at exact pixels). Skip install: built on generated footage, against our real-assets rule |
| [diffusionstudio/lottie](https://github.com/diffusionstudio/lottie) | `text-to-lottie` skill: writes and fixes Lottie JSON for a Skia player | MIT · 2026-07-25 | **companion candidate** only when the deliverable is a Lottie file (web/app loaders, icons); not needed for video |
| [misbahsy/claude-horizon-animation](https://github.com/misbahsy/claude-horizon-animation) | 3 skills: reels, lab explainers, sketch-to-simulation | **no licence** · 2026-09-23 | **skip** (unlicensed; nothing we lack) |
| [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo) | Source of a code-drawn music video, often used as a style reference in the library | **no licence** · 2026-09-25 | **skip** (reference to watch, not code to copy) |

## nexu-io/open-design (vetted 2026-10-30)

[nexu-io/open-design](https://github.com/nexu-io/open-design) is a design-agent workspace (Apache-2.0, commit `12d970e`,
2026-10-30) with 171 skills, mostly web/UI design; its motion pieces target its own app and CLI (`od media …`). Read; only
`ui-animation`'s scripts were vendored. Taken: the reference-compare step (rewritten as our `refcompare.sh`, ffmpeg only), track-retiming numbers, measure
reference timelines, seeded textures, chart axes before values (`craft.md`).

| Skill | What it is | Licence | Verdict |
|---|---|---|---|
| `skills/ui-animation` (from [mblode/agent-skills](https://github.com/mblode/agent-skills/tree/5a781a88ed60c1033767b6b6a966887cd93dd912/skills/ui-animation)) | Measures motion in a recording: `extract_frames.py` → `track_motion.py` (OpenCV) → `fit_curves.py` (scipy; spring k/d at mass 1, i.e. our `spring(t, k, d)`, plus a cubic-bezier, with fit error) | MIT | **Vendored** (approved 2026-10-30) into `scripts/measure/` unchanged, with three of its reference notes. Tested on a synthetic clip: exact (170.4 / 20.04 for 170 / 20) when the window starts on an empty frame, biased (235 / 25) when the element is on screen in frame 0. Also **borrowed**: choreography offsets, measured open/close springs, rubber band, momentum projection, odometer digits |
| `skills/motion-design` | Video craft + Open Design's HyperFrames film contract | Apache-2.0 | **borrow** (above). Its contract and `od` CLI are app-specific |
| `skills/review-animations`, `craft/animation-discipline.md` | UI motion review standards (durations, reduced motion, interruptibility) | MIT (Matt Pocock) / Apache-2.0 | **skip** for video: web/app UI rules; the video equivalents are already in `craft.md` |
| `skills/huashu-art-motion`, `skills/motion-lab` | Art-style recipes for canvas explainers; 160 web-animation cases (Chinese) | MIT | **skip** for now: `animate` covers illustrated explainers; motion-lab is web interactions |

## Engines

| Engine | Licence and commercial terms | Latest (checked) | Fit for this skill |
|---|---|---|---|
| **Plain canvas + Playwright + ffmpeg** (this skill) | Our code; Playwright Apache-2.0; ffmpeg LGPL/GPL builds | — | Default: one `draw(t)`, every format/language/variant, no licence questions, provably deterministic |
| [HyperFrames](https://github.com/heygen-com/hyperframes) (HTML/CSS/GSAP → MP4) | Apache-2.0: commercial use permitted; keep LICENSE/NOTICE | v0.8.144, 2026-10-10 (pre-1.0, ships daily: pin per project) | When the piece is HTML/GSAP, Lottie or Three.js, or edits real footage. `npx hyperframes init`; telemetry off with `HYPERFRAMES_NO_TELEMETRY=1` |
| [Remotion](https://github.com/remotion-dev/remotion) (React → MP4) | Source-available. Free for individuals and companies of **≤ 3 people**; above that a Company Licence (creators ~$25/seat/month; render automation $0.01/render, $100/month minimum) per [remotion.pro/license](https://www.remotion.pro/license). Agencies: a client-owned project adds both headcounts ([FAQ](https://www.remotion.dev/docs/license/faq)); a draft for 5.0 would count contractors too (unmerged) | v4.0.534, 2026-10-07 | React teams, timeline UI, many editors. Check headcount before client work |
| [GSAP](https://github.com/greensock/GSAP) | Free "Standard No Charge" licence (Webflow, since 2025-04-30), commercial use incl. SplitText/MorphSVG; banned only for visual no-code animation builders that compete with Webflow ([licence](https://gsap.com/standard-license)) | 3.15.0, 2026-04-13 | Inside HyperFrames or a DOM engine. Skills: `npx skills add https://github.com/greensock/gsap-skills` (MIT, 8 skills) |
| [Motion](https://github.com/motiondivision/motion) (ex-Framer Motion) | MIT; Motion+ is a paid add-on | 14.1.0, 2026-10-09 | Websites and landing pages, not video: no frame-seek export. Skill: `npx motion-ai` |
| [lottie-web](https://github.com/airbnb/lottie-web) | MIT | 5.13.0 (npm 2025-05-21); effectively dormant since late 2024 | Playing After Effects JSON inside a renderer (`goToAndStop(frame, true)` per frame). For new Lottie work consider LottieFiles' dotLottie (MIT, active) |

`npx skills` is Vercel's `skills` CLI (MIT): it installs into the project's `.claude/skills/` by default (`-g` for
`~/.claude/skills/`), symlinks unless `--copy`, and sends anonymous telemetry unless `DISABLE_TELEMETRY=1`/`DO_NOT_TRACK=1`.
The skills.sh audit badges disagree with each other; read the SKILL.md files yourself.

## Installed companions

`motion-studio/install-companion-skills.sh` installed 40 companion skills at pinned commits (HyperFrames skills at v0.8.79 to
match the pinned CLI); `.claude/skills/VENDORED.md` lists each with its source, commit, licence and patch. Patches: HyperFrames
skills get a project-policy header (no self-update, no feedback/telemetry, house rules win) and lose the post-render feedback
section; the student-kit editing skills use local `words.py --shape scribe` instead of the ElevenLabs transcriber.
Installed: HyperFrames (15 skills + motion-doctrine, cut-the-curve, seam-craft), product-launch-motion, animate, motion-broll,
object-separation, short-form-edit, video-storytelling, cut-silences, cut-mistakes, 8 GSAP skills, 6 iart-ai design skills.
Left out on purpose: Remotion-based skills (licence above 3 people), faceless-explainer (invented visuals), music-to-video
(stock/generated music), captions-overlay (ignores ad UI zones), PR/changelog/Figma/slideshow/Remotion-migration workflows.
`video-storytelling` cites QA scripts its repo doesn't ship: use its rules, run our `qa.py` instead.
To update: bump a commit in the script, re-run it, review the diff, commit.

## Before installing any of them

- Install per project, pinned to a version or commit; never `@latest` in a client project.
- Read every SKILL.md and script it ships. Red flags seen in this batch: scripts that upload media to third parties, telemetry
  and "send feedback" instructions, network scraping, `--break-system-packages`, global npm installs, unpinned model downloads.
- Turn telemetry off (`HYPERFRAMES_NO_TELEMETRY=1`, `DO_NOT_TRACK=1`, `DISABLE_TELEMETRY=1`).
- A companion skill's house rules lose to ours where they clash: real UI only, verbatim copy, no invented data, original or
  supplied music, no HUDs or corner labels.

## Licences we've already relied on
| Asset | Licence | Obligation |
|---|---|---|
| Salamander Grand Piano (SFZ) | CC BY 3.0 | credit line in the description/README |
| Kawai upright samples used | CC0 | none |
| Natural Earth 10 m admin-1 | public domain | none (credit appreciated) |
| Inter font | SIL OFL 1.1 | none for video use |
| Client logos / UI | client's | only with the client's approval; customer logos imply endorsement |

## Credits

Ideas adapted (rewritten, not copied) from: howseen-ai/claude-motion-design, cth9191/animate (text-bounds probe and sound-arc
checks), heygen-com/hyperframes (caption grouping, voice carve, motion doctrine; Apache-2.0), AbubakrChan/product-launch-motion,
nateherkai/hyperframes-student-kit, iart-ai/motion-design-skills, whaleyxbt/claude-motion, charlie947/motion-graphics-skills,
Barty-Bart/motion-graphics, remotion-dev/skills, and, as uncopyrighted ideas only, t3knobox/klik-anim-skill-creation.

## Re-vet, 2026-10-21 (full notes: `vetting-2026-10-21.md`)

Requested again for educational explainers; re-cloned and read, nothing executed. Changes since 2026-10-10:
- **charlie947/motion-graphics-skills** (MIT, `229022ebca76`): now a **companion**: `vox-explainer` (30–60 s documentary
  explainer, sourced facts, script approved before build, 9:16) and `motion-effects` (16 "A becomes B" recipes). Installed with a
  policy header; `brand-intake` (edits CLAUDE.md) and `apple-launch-film` (unpinned `npx skills add`) left out.
- **howseen-ai, whaleyxbt, haidrrrry, LottieFiles, 199-biotechnologies:** unchanged since the last vet; verdicts stand
  (borrow / skip). **remotion-dev/skills:** new commits, still no licence file: borrow ideas only.
- **yihui-dev/awesome-opus5-5-videos** (list MIT; each prompt belongs to its creator): 703 prompts, 116 explainers, no skills.
  Ideas borrowed into `craft.md` § Educational explainers; don't copy prompt text.
- **MengTo/threeui** (MIT): ~50 real-time WebGL website heroes, not a video tool (wall clock, unseeded randomness, CDN and
  analytics calls). Use as metaphor ideas redrawn in `draw(t)`; only its shader-only backgrounds could be seeked via `u_time = f(t)`.
- **remotion / motion / motion-dev skill:** engines or web-UI libraries, not video skills; Remotion's company licence applies
  above 3 people.
