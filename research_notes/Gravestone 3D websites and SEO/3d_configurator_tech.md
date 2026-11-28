# Web-Based 3D Headstone/Monument Configurator: Technology, Pipeline, Features, Build-vs-Buy and Cost Brief (white-label for US/Canada monument dealers)

Research date: 2026-11-28. Method: web search and page reads using Firecrawl, 16 tool calls. Some items are marked "(not re-verified this session)": they are standard references from prior knowledge and should be checked before they are quoted to a client.

---

## 1. Rendering stack options (three.js, R3F + drei, Babylon.js, PlayCanvas, model-viewer, Unity WebGL) and WebGPU status

### Takeaway
three.js is the default choice for a configurator embedded in a marketing site. It is about 185 kB gzipped against about 1.8 MB for Babylon core, it has by far the largest ecosystem, and add-ons for CSG, text and decals are available. Use React Three Fiber + drei if the agency's UI is React, and use Google `<model-viewer>` (which is built on three.js) as the AR hand-off layer. WebGPU now ships in every major browser, including iOS Safari 26, but a WebGL2 fallback is still required in 2026 because Firefox on Android and Linux, iOS versions before 26, and older Macs do not support it.

### Cited Findings
- Bundle sizes (minified and gzipped, full import, Sept 2026): three.js about 185 kB (`three`) and about 300 kB (`three/webgpu`); Babylon.js about 1.8 MB (all of `@babylonjs/core`); PlayCanvas about 615 kB. — [Utsubo comparison 2026](https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison)
- Bundlephobia puts `three@0.187.0` at about 742 KB raw / 186 KB gzip and `@babylonjs/core@9.35.0` at about 8.3 MB raw / 1.8 MB gzip. Babylon's own docs say "tree shaking is currently not very effective" because its internal objects are deeply connected. The author recommends three.js for "Product configurator or e-commerce 3D viewer: … Bundle size and load time affect conversion." — [Peter Csipkay, Three.js vs Babylon.js](https://www.petercsipkay.com/blog/threejs-vs-babylonjs/)
- PlayCanvas is "specifically optimized for mobile", with ASTC/DXT texture selection and GC tuning. Three.js and Babylon "require more manual optimization for mobile." Three.js weekly npm downloads grew from about 2.5M to 12.2M between Sept 2025 and Sept 2026, about 39 times Babylon's. — [Utsubo](https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison)
- A developer who built the same furniture configurator in all three engines concluded: "Three.js has earned its position as a compelling default for web-led 3D work". He recommends three.js for "3D within an existing website" and Babylon for "a substantial interactive 3D application". He notes that Babylon's shadow-only material helped place a model on a page colour without a visible floor seam. — [Niall Arnfield comparison](https://niallarnfield.com/threejs-vs-babylonjs-vs-playcanvas/)
- `<model-viewer>` supports three AR modes: WebXR and Scene Viewer on Android, and Quick Look on iOS. "WebXR is our default mode on Android as it is faster (no redownload of model)… QuickLook only supports Apple's proprietary USDZ format, but <model-viewer> can now auto-generate a USDZ on the fly… It also allows material edits in 3D mode to propagate into QuickLook." — [model-viewer FAQ](https://modelviewer.dev/docs/faq.html)
- WebXR mode requires HTTPS, and inside an iframe the iframe must grant the `xr-spatial-tracking` permission. A separate `ios-src` (.usdz/.reality) can be supplied if auto-generation is not good enough. — [modelviewer.dev AR examples](https://modelviewer.dev/examples/augmentedreality/)
- With material variants, Quick Look via auto-generated USDZ sends the currently selected variant to AR, but the user cannot switch variants while in AR. — [model-viewer discussion #3316](https://github.com/google/model-viewer/discussions/3316)
- WebGPU status: Safari 26.0 (Sept 15, 2025) on macOS, iOS, iPadOS and visionOS; Firefox 141 on Windows (Jul 2025); Firefox 145/147 on Apple-silicon macOS (Nov 2025 / Jan 2026). It is not supported in Firefox on Linux, Intel Macs or Android. — [programming-helper WebGPU 2026 table](https://www.programming-helper.com/tech/webgpu-2026-next-generation-browser-graphics-compute-api); [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- MDN lists Chrome Android 121+, Samsung Internet 25+, Safari iOS 26+ and Android WebView 121+ as full support, and Firefox for Android as no support. — [MDN WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)
- Desktop Safari 26 counts as "partial" on caniuse because WebGPU is on by default only on macOS 26 Tahoe or later. — [programming-helper citing caniuse notes](https://www.programming-helper.com/tech/webgpu-2026-next-generation-browser-graphics-compute-api)
- Three.js, Babylon and PlayCanvas all have WebGPU backends. "WebGPU changes the implementation, not the decision overnight." — [Niall Arnfield](https://niallarnfield.com/threejs-vs-babylonjs-vs-playcanvas/); [Peter Csipkay](https://www.petercsipkay.com/blog/threejs-vs-babylonjs/)

### Inferences
- **Recommended stack:** three.js (WebGLRenderer, or `WebGPURenderer`, which falls back to WebGL2 automatically) inside React Three Fiber + drei, with Vite as a standalone widget bundle. Use `<model-viewer>` only for the "View in AR" button, passing it a GLB exported from the live scene with `GLTFExporter`. A headstone scene is simple: one to three meshes, a single environment map and a ground plane. WebGL2 is fully sufficient, so WebGPU brings little benefit for this product. The win from WebGPU would be marginal, and supporting two renderers adds QA cost.
- **Unity WebGL:** not a good fit. Unity WebGL builds are typically multi-MB, start slowly on mobile, and are hard to SEO or embed cleanly. I found no 2026 source with numbers in this session. One 2026 comparison exists ([Cinevva](https://app.cinevva.com/blog/2026-06-09-web-game-engines-2026-comparison)), but its content did not load.
- **Babylon.js:** a reasonable choice if the team prefers a batteries-included engine (Inspector, GUI, CSG2 via Manifold). The cost is roughly 0.5–1.5 MB extra JS, which hurts mobile load on dealer sites.
- **PlayCanvas:** strong mobile performance and an editor. Its proprietary hosted editor and team workflow add vendor dependence. Medium fit.
- **model-viewer alone** (no custom engine) cannot do live parametric shape and text editing well, because it is a viewer for pre-made GLBs with material and variant swaps. It could, however, deliver an "MVP-lite" that uses pre-made GLBs per shape plus a canvas-texture overlay for text.
- **Embeddability:** ship the configurator as (a) a hosted page per tenant (`design.dealer.com` or `app.agency.com/d/{dealer}`), (b) an `<iframe>` embed snippet, and (c) a thin WordPress plugin or shortcode that outputs the iframe or script tag. An iframe isolates CSS and JS conflicts with dealer themes. It needs `allow="xr-spatial-tracking; fullscreen"` and postMessage for height and lead events.

### Gaps
- No measured 2025–2026 mobile FPS benchmark of three.js vs Babylon vs PlayCanvas for a configurator-style scene was found (one Reddit claim says PlayCanvas reaches about 2x the FPS, but it is anecdotal and unverified).
- Unity WebGL 2026 build size and mobile numbers were not confirmed.

---

## 2. Geometry approach (parametric vs glTF), engraved/V-cut text and emblems, laser-etched photos, bronze plaques

### Takeaway
Generate the stone in code: extrude 2D outlines (flat, serpentine, oval, heart, peon and other tops) with `ExtrudeGeometry` or `Shape` and bevels, and parametrise width, height and thickness in inches. Render lettering and emblems as **texture-space effects** (a per-face canvas-generated normal, roughness and albedo map, or decals), not real CSG. Real CSG (three-bvh-csg) is possible but fragile for arbitrary fonts, and is only worth doing for final high-quality export. A laser-etched photo is an image-processing step (grayscale, contrast or curves, optional dithering), with the result inverted into a "light-on-black" albedo and roughness mask on the polished face.

### Cited Findings
- three-bvh-csg is "an experimental, in progress… fast and dynamic" CSG library on three-mesh-bvh, "more than 100 times faster than other BSP-based three.js CSG libraries in complex cases." All brushes must be two-manifold (watertight), and "due to numerical precision and corner cases resulting geometry may not be correctly completely two-manifold." It supports SUBTRACTION and HOLLOW_SUBTRACTION. Its own docs point to Manifold CAD for robust operations. — [three-bvh-csg README](https://github.com/gkjohnson/three-bvh-csg)
- Older BSP CSG (csg.js / ThreeCSG) took "about 30 seconds to engrave the word Hello". The accepted answer: a custom-jewelry site achieved fast engraving with **bump maps drawn on a single canvas**, not CSG. — [Stack Overflow: Three.js fast text engraving](https://stackoverflow.com/questions/42701493/three-js-fast-text-engraving)
- Working demos of CSG text engraving exist. sbcode shows real-time circular text engraving that uses CSG subtract with `TextGeometry` on a ring. — [sbcode.net engraving example](https://sbcode.net/threejs/engraving/); [HarveyLijh/Text_Engraving_N_Extrusion (three.js + THREE-CSGMesh)](https://github.com/HarveyLijh/Text_Engraving_N_Extrusion)
- three.js has an official CSG example built on three-bvh-csg (added in r149). — [three.js PR #25299](https://github.com/mrdoob/three.js/issues/25299)
- troika-three-text (SDF text rendering for three.js) is maintained in the protectwise/troika monorepo. — [troika-three-text](https://github.com/protectwise/troika/tree/main/packages/troika-three-text)
- Existing headstone designers advertise separate visualisations for "Bronze Plaque", "Laser Etched Black Granite Headstone" and "Traditional Engraved Full Monument". They also list YAG-lasered stainless steel plaques and run on HTML5 (`headstonesdesigner.com/design/html5/index3d.php`). — [MemorialsDesigns.com](https://memorialsdesigns.com/)

### Inferences (recommended implementation)
- **Shape library as data:** each shape is a JSON 2D path (SVG path or a list of bezier segments) in normalised units, plus rules: which edges are polished or rock-pitch, and whether there is a base, a slant, a bevel or a flat marker. At runtime, scale to W×H×D inches and build with `THREE.Shape` → `ExtrudeGeometry({ bevelEnabled, bevelSize, bevelSegments })`. Uprights, slants, bevel markers, flat markers and bases cover most US dealer catalogs. 20–40 shapes is a realistic launch set. Adding a shape becomes a 1–2 hour data task instead of a modelling job.
- **Rock-pitch edges:** apply displaced or normal-mapped noise on the side faces using a separate material group (a rock-pitch normal map plus a lighter, rough albedo). Real vertex displacement is optional on desktop. "Sawn" and "polished" finishes are simply different roughness and albedo values on each face group.
- **Engraved/V-cut text (MVP):** lay out text in a 2D canvas or OffscreenCanvas per face using the dealer's fonts (Roman, Script, Gothic and others loaded as WOFF2). Produce three maps: (1) albedo, where letters are lighter "frosted" stone grey on polished black, or shaded/painted for gold leaf; (2) roughness, where letters are rough; (3) a normal map computed from a distance-field blur of the letter mask, so the V-cut has bevelled walls that catch light. A 2048×2048 normal map on the face reads convincingly as V-cut at configurator zoom levels. This is the same approach as the bump-map answer above.
- **Real geometry (v2 or export only):** for close-up hero renders or CNC/stencil exports, run three-bvh-csg in a Web Worker. Use `TextGeometry` from opentype paths (or SVG emblems via `SVGLoader` → `ExtrudeGeometry`) as the cutting brush. Expect hundreds of milliseconds to seconds for long inscriptions, so debounce and never block typing. Manifold (WASM) is the more robust alternative.
- **Emblems/carvings:** keep emblems as SVG (vector) in the dealer catalog. Rasterise them into the same per-face canvas that the text uses, as a normal, roughness and albedo stamp. For "sculpted/shaded carving", use a pre-made grayscale height map per emblem converted to a normal map. drei's `<Decal>` works for emblems on curved surfaces (not re-verified this session).
- **Laser-etched photo on black granite:** client-side pipeline: crop → grayscale → auto-levels/CLAHE → slight unsharp mask → optional Floyd–Steinberg or ordered dither (lasers etch dots). The output drives both albedo (etched pixels light grey, unetched pixels jet black) and roughness (etched areas matte). Show it only on "Jet Black / Absolute Black" granites. Etching on light granite has poor contrast, so block it in the product rules. Store the original upload for the dealer's artist, because the preview is only illustrative.
- **Ceramic/porcelain photo medallion:** a separate oval or round mesh inset with a glossy material and the colour photo.
- **Bronze plaques:** a flat-marker variant using a bronze PBR material (metalness 1, roughness about 0.35, dark patina in recesses). Raised letters are rendered as an inverted normal map with height, and the background is "pebble" texture. These products sell on granite bases, so model them as plaque mesh plus granite base.
- **Avoid pre-made glTF per shape** except for complex sculpted items (angels, crosses, vases, lanterns, benches). Those should be purchased or modelled GLBs, under 300 KB each after Draco/Meshopt and KTX2, attached at snap points.

### Gaps
- I found no published technical write-up from a monument configurator vendor on how they render V-cut text. The approach above is engineering judgement backed by the general three.js engraving discussion.
- No timing benchmarks for three-bvh-csg on text brushes were found.

---

## 3. Materials: granite PBR textures, texture compression, lighting

### Takeaway
Generic CC0 granite textures exist (Poly Haven, cgbookcase, 3dtextures.me), but **the named commercial colours (Jet Black, India Red, Barre Gray, Blue Pearl, Bahama Blue) must come from real slab photos**. Get them from the dealer's or wholesaler's sample tiles, or photograph them with cross-polarised light. Turn each into a seamless 2K albedo with a shared roughness and normal set, then compress to KTX2 (ETC1S for albedo, UASTC for normals). Lighting should be a single small HDRI environment plus a soft contact shadow.

### Cited Findings
- CC0 granite PBR sets: Poly Haven "Granite Tile 04" ships Base Color, Normal, Height and Roughness maps (CC0) — [Mixos mirror of Poly Haven](https://www.mixos.io/free-textures/tiles/ph_granite_tile_04). cgbookcase "Granite 01/05/07" are CC0 with Metalness/Roughness and channel-packed workflows — [cgbookcase Granite 01](https://www.cgbookcase.com/textures/granite-01-small), [Granite 07](https://www.cgbookcase.com/textures/granite-07-small). A granite category also exists at [3dtextures.me](https://3dtextures.me/category/rocks/granite/).
- KTX2/Basis: "GPU texture formats… remain compressed in GPU memory. As a result, they (1) upload to the GPU much more quickly, and (2) require much less GPU memory." glTF-Transform supports `KHR_texture_basisu`. — [glTF-Transform KHRTextureBasisu](https://gltf-transform.dev/modules/extensions/classes/KHRTextureBasisu)
- Khronos introduced KTX 2.0 + Basis Universal for glTF to reduce both download size and GPU memory. Uncompressed images can create, for example, 96 MB of textures in GPU memory, which "slows performance and eats battery on portable devices." — [Khronos KTX 2.0 launch overview (PDF)](https://www.khronos.org/assets/uploads/apis/KTX-2.0-Launch-Overview-Apr21_.pdf)
- Real case numbers: GLB with PNG textures was 50 MB on disk / 800 MB GPU; KTX2 UASTC was 25 MB / about 50 MB GPU; KTX2 ETC1S was 5 MB / about 20 MB GPU. The rule of thumb is a 2–4x reduction on disk and a 4–8x reduction in memory. ETC1S shows blocky artifacts on gradients, so use UASTC for normals and lightmaps. — [Paradowski ZenCompress](https://paradowski.com/stories/introducing-zencompress-for-gltf)
- KTX2 quality can be poor without parameter tuning. — [glTF-Transform discussion #1614](https://github.com/donmccurdy/glTF-Transform/discussions/1614); [three.js forum](https://discourse.threejs.org/t/a-lot-of-memory-with-gltf/20191)
- PlayCanvas selects ASTC on mobile and DXT on desktop automatically. In three.js the KTX2Loader transcodes Basis to the device's format. — [Utsubo](https://www.utsubo.com/blog/threejs-vs-babylonjs-vs-playcanvas-comparison)

### Inferences
- **Granite pipeline per colour (about 1–2 hours each once the setup exists):** shoot a 12×12" polished sample with cross-polarisation and a colour checker → remove reflections → make tileable (Substance Sampler, Materialize or Photoshop offset) → 2048² albedo. Granite is visually isotropic speckle, so one shared roughness and normal set (polished ≈ roughness 0.05–0.15, honed ≈ 0.4, rock-pitch ≈ 0.9) is reused across all colours. Each colour therefore adds only an albedo texture of about 150–400 KB as KTX2 ETC1S at 2K. A launch library of 25–40 common North American colours is realistic. Wholesalers such as Rock of Ages, Coldspring and Indian or Chinese exporters publish sample photos, but **licensing must be checked**, and dealer-provided samples are the safest source.
- **Polished granite realism** comes mostly from reflections. Use a 1K–2K HDRI (an outdoor overcast or cemetery-like sky from Poly Haven, CC0), apply `envMapIntensity` tuning and clearcoat on polished faces, use `AccumulativeShadows` or `ContactShadows` (drei), and use ACES/AgX tone mapping. No real-time shadows from multiple lights are needed.
- **Budget:** about 1 HDRI at 1K .hdr (~1.5 MB) or a KTX2/RGBE-compressed equivalent (~0.5 MB), loaded after first paint.

### Gaps
- I did not find a commercial vendor selling scanned **named** monument granite PBR sets. Sourcing will likely be DIY or come from the dealer.
- Licensing terms of wholesaler colour-chart photos were not checked.

---

## 4. Features: MVP vs v2 (pricing rules, presets, AR, background, share, PDF, admin, CRM, multi-tenant)

### Takeaway
The MVP should be the full quote loop: configure → see the price → submit a lead carrying a PNG/PDF proof → the dealer gets an email and a CRM record. AR, cemetery-photo placement, AI features and deep admin can come later. Competitors in the niche already offer live 2D/3D preview with instant pricing, so 3D alone is not a differentiator. **White-label multi-tenancy, dealer-controlled pricing and lead routing are.**

### Cited Findings
- Existing niche players advertise: "Interactive 2D & 3D Designer… customize dimensions, lettering, and portraits live in 2D and 3D with instant pricing" — [HeadstonesDesigner shapes](https://headstonesdesigner.com/headstones-shapes.html); and "Pricing and business plans" — [HeadstonesDesigner catalog](https://headstonesdesigner.com/catalog.html).
- Monu Design (Monument Warehouse, wholesale only) runs this flow: choose category, size and granite → personalise with names, dates, artwork, portraits and inscriptions → preview with the family → "Save the design with a reference number. Approved customers can view pricing and create a quote" → approve and order. It is aimed at dealers who sell with the family in the room. — [Monument Warehouse Design Online](https://www.monumentwarehouse.com/design-online.html)
- DesignMart's Online Monument Designer offers "more than 1,500 monument designs and more than 3,500 carvings." — [DesignMart](https://www.designmart.com/online-catalog-and-monument-designer/monument-designer/)
- Retail dealer sites already use "design in 3D, get a free estimate" flows. — [The Monument Store](https://www.themonumentstore.com/); [Thomas Monuments](https://thomasmonument.com/online-headstone-monument-designer/); [Quincy Memorials ("send your design to our award-winning drafters")](https://quincymemorials.com/design-your-headstone/); [headstone.app 3D designer with family collaboration](https://headstone.app/shop/)
- AR on iOS can be auto-generated from the live scene (USDZ), and material edits carry over into Quick Look. — [model-viewer FAQ](https://modelviewer.dev/docs/faq.html)

### Inferences: feature split

**MVP (launch, about 8–12 weeks):**
1. Product types: upright (die + base), slant, bevel marker, flat marker, laser-etched black upright. 20–40 parametric shapes.
2. Size presets in inches (for example, die 24×6×20 with base 36×12×6, plus companion 36–48" widths) and dealer-defined "cemetery rules" presets, such as max width, flat-only and bronze-only sections.
3. Granite colour picker (15–30 colours) and finish per face (polished, rock-pitch, sawn).
4. Text: up to N lines per side, 6–10 fonts, size, alignment, curved line, V-cut vs. painted or gold-leaf fill.
5. Emblem library (SVG; about 100–300 to start, licensed or drawn) and an upload-your-own-art request.
6. Laser-etched photo upload with a client-side etch preview.
7. Real-time price: base price per shape × size table + colour multiplier or tier + per-letter or per-line lettering + emblem flat fee + etching by square-inch tiers + vase or photo add-ons + optional setting or foundation fee. Show "Estimated price, final quote by dealer." Rules are JSON per tenant and evaluated client-side and server-side.
8. Views: front, back, 3/4, top; mobile-friendly orbit; 2D fallback if WebGL fails.
9. Save/share link (design JSON stored server-side, short URL) and "email me my design".
10. Proof export: PNG snapshot (`renderer.domElement.toDataURL` at 2x) plus a PDF proof (server-side with Puppeteer, or pdf-lib client-side) listing specs, dimensions, inscription text, fonts and price. The dealer's artist needs the **text and specs**, not only the image.
11. Lead capture: name, email, phone, cemetery, timeline → email to the dealer (Postmark or SES) + webhook to HubSpot (Forms/Contacts API), GoHighLevel (inbound webhook or API) or Zapier. Include a consent checkbox for SMS/TCPA.
12. Multi-tenant white-label: per-tenant theme (logo, colours, fonts), catalog, prices, email recipients, custom domain or subdomain, and embed snippet.
13. Basic dealer admin: edit prices, enable or disable shapes and colours, view leads.

**v2:**
- AR "see it at the cemetery" (model-viewer WebXR / Quick Look at 1:1 scale, `ar-scale="fixed"`).
- "Place on a cemetery background": the user uploads a photo of the plot, sets the horizon, and the stone is composited at scale. A cheaper option is a set of five stock cemetery backdrops.
- Companion and double monuments, family name plus individual side panels, vases, photo ceramics, benches, cremation memorials, and full mausoleum-lite.
- Design gallery or templates ("start from a design") and a dealer-curated library.
- Dealer admin v2: price import from CSV, per-cemetery rule sets, staff accounts, quote-to-order status, e-signature on the proof, deposit payment (Stripe).
- Analytics: funnel per tenant (opened → configured → submitted), A/B testing of the CTA.
- Multi-language (EN/FR for Quebec, ES), metric units for Canada.
- Wholesaler/manufacturer mode (a B2B2B tenant hierarchy: manufacturer → dealers).

**Multi-tenant architecture (inference):**
- One SPA bundle on a CDN, with a tenant config loaded by hostname or embed key: `GET /api/tenants/{slug}/config` (theme, catalog IDs, price rules, feature flags).
- Postgres (Supabase or Neon) tables: tenants, users, catalogs (shapes, colours, fonts, emblems: global library plus per-tenant overrides), price_rules (JSONB), designs (JSONB + thumbnails), leads. Row-level security by tenant_id.
- Object storage (Cloudflare R2 or S3) for uploads and textures, behind Cloudflare or Bunny CDN.
- Serverless functions for lead webhooks, PDF render and email.
- The global asset library (shapes, granite, emblems) is shared, so each new dealer is mostly configuration: about 2–6 hours of onboarding.

### Gaps
- Pricing for HeadstonesDesigner "business plans" and MemorialsDesigns dealer subscriptions could not be read. The pages render client-side ("Loading 45%") or do not publish prices.
- No public data was found on typical monument-dealer price-rule structures. The model above is based on how dealers commonly price (per shape and size, colour tier, lettering), not on a cited source.

---

## 5. Existing SaaS configurator platforms: pricing and fit vs custom build

### Takeaway
General configurator SaaS is either too e-commerce or personalisation-oriented (Zakeke) or enterprise-priced (Threekit at $30k–100k+/yr, $4k/mo listed on SAP). None models headstone-specific needs such as V-cut lettering, etch preview or cemetery rules out of the box. Per-dealer subscriptions also break an agency's white-label margin. For an agency serving many dealers, **a custom three.js build with a shared asset library is the better long-run fit**. Niche monument designers (HeadstonesDesigner, MemorialsDesigns, Monu Design, DesignMart) are the real competitors to benchmark against, or possibly to partner with.

### Cited Findings
- Threekit: "Pricing is custom." — [Threekit pricing](https://www.threekit.com/pricing). It is estimated "From $999/mo (legacy public price); now demo-only", with enterprise contracts at "$30k–$100k+ / yr (est.)" plus render credits and per-SKU fees — [CPQ3D cost guide](https://cpq3d.com/3d-product-configurator-cost/). The SAP Store lists "Threekit Visual Commerce. Per Month. USD 4,000.00" — [SAP Store listing](https://www.sap.com/products/crm/partners/threekit-inc-threekit-3d-and-augmented-reality.html).
- Zakeke: "From $69.90 (Starter) to $299.90 (Scale) billed monthly, or $59 to $255 a month billed annually, plus 1.5% to 1.9% per customized sale" — [Inspir3d Zakeke review](https://inspir3d.io/en/zakeke-review-pricing-alternatives-custom/). A starting fee of 1.9% per transaction (floor $0.02) is also cited by [SourceForge](https://sourceforge.net/software/compare/Product-360-Configure-vs-Zakeke/). **These conflict** with CPQ3D's "€19/mo → €459+/mo" — [CPQ3D](https://cpq3d.com/3d-product-configurator-cost/). Confirm directly with Zakeke.
- Zakeke's Engagement UI and some price/condition features are gated to the Scale and Enterprise plans. — [Zakeke help center](https://zakeke.zendesk.com/hc/en-us/articles/360009350574-Introduction)
- Expivi is estimated at about €499+/mo with modelling fees extra (not published). Roomle runs about €99–€499+/mo, is furniture-focused and has a free dev tier. — [CPQ3D](https://cpq3d.com/3d-product-configurator-cost/)
- Vectary's pricing page (Nov 2026) shows tiers of about $15/mo (Starter), $25/mo and $150/mo (Team, 250 projects, 5 seats) with AI credits. The scraped page layout is ambiguous about which tier is which, and Vectary is a design and embed tool, not a quote engine. — [Vectary pricing](https://www.vectary.com/pricing/)
- CPQ3D (a vendor, and therefore biased) sells pay-per-quote-request pricing at €3–€12 per request after 10 free. It claims a white-label/multi-tenant uplift of "+30–50% on license" at mid-market SaaS and "often €15k+/yr" at enterprise level. Its Year-1 archetypes are: mid-market SaaS ≈ €46k, enterprise ≈ €121.5k, custom build ≈ €74k (€45k dev + models + hosting + fixes), and open-source self-host ≈ €45.6k ("~40 dev-days × €600"). — [CPQ3D cost guide](https://cpq3d.com/3d-product-configurator-cost/)
- Per-render credit models are risky for high-traffic sites: "bots and curious browsers burn through credits". Per-seat models are worst for dealer networks: "every dealer is a 'user,' so costs explode". — [CPQ3D](https://cpq3d.com/3d-product-configurator-cost/)
- Monu Design (Monument Warehouse) is free to approved wholesale accounts as a sales tool tied to its wholesale ordering, and is "WHOLESALE ONLY". — [Monument Warehouse](https://www.monumentwarehouse.com/design-online.html)
- A forthcoming "Memorra 3D Casket Creator and Custom Tombstone Designer" is announced for 2027 (Facebook video; low-reliability source). — [Facebook](https://www.facebook.com/61558835249900/videos/your-life-your-personality-your-legacy-why-settle-for-ordinary-when-your-final-r/1926555908515118/)

### Inferences
- **Buy option worth considering:** license or partner with an existing monument-specific designer (HeadstonesDesigner/MemorialsDesigns) if they offer dealer plans. This gives the fastest time to market but limited white-label control and differentiation.
- **Shopify 3D:** Shopify hosts GLB/USDZ media on product pages but has no parametric configurator. It is only relevant if a dealer sells stock markers via Shopify.
- **Sketchfab:** a viewer and hosting platform only, with no configuration logic and visible branding on lower tiers. Not a fit (pricing not re-verified this session).
- **Break-even (rough):** at 30 dealers paying $149–$299/mo, an agency grosses about $54k–$108k/yr, enough to amortise a $40k–$80k custom build in year 1–2. Doing the same on Threekit or Expivi would cost the agency $6k–$48k per year per tenant before margin.

### Gaps
- HeadstonesDesigner, MemorialsDesigns and headstone.app B2B pricing was not retrievable.
- DesignMart's subscription price was not checked.

---

## 6. Effort and cost estimates; open-source projects and demos to learn from

### Takeaway
A competent senior three.js/React developer plus a part-time 3D/texture artist can ship a white-label MVP in roughly **600–900 hours**: about $45k–$110k at US agency rates, or $25k–$50k with offshore or nearshore talent. Hosting is cheap: about $50–$200/mo for the first 50 dealers on a CDN plus serverless. Marginal cost per dealer is mostly onboarding time and email or PDF volume, a few dollars a month. The external benchmark is CPQ3D's estimate of about 40 dev-days for a basic open-source configurator, and €45k dev for a custom build.

### Cited Findings
- "For open-source, Three.js and Babylon.js are free libraries (but expect 40+ developer days to build a usable configurator on top)." Year 1 for open-source self-host: "~40 dev-days × €600 + 25 models × €600 + €600 hosting + €6k maintenance" ≈ €45.6k. Custom build (agency): "€45k dev + 25 SKUs × €800 + €1.2k hosting + €8k year-1 fixes" ≈ €74.2k. "Year 3+: SaaS wins on maintenance. Three.js needs ongoing security patches, model pipeline upkeep, and renderer upgrades." — [CPQ3D cost guide](https://cpq3d.com/3d-product-configurator-cost/) (vendor source, so treat as indicative)
- Browser-rendered (WebGL on the visitor's device) configurators have "no streaming fees… 1,000 extra visitors cost you nothing". Pixel-streaming platforms bill per GPU-minute. — [CPQ3D](https://cpq3d.com/3d-product-configurator-cost/)
- Learning resources and demos: [three.js CSG example (three-bvh-csg)](https://github.com/mrdoob/three.js/issues/25299); [sbcode real-time engraving](https://sbcode.net/threejs/engraving/); [Text_Engraving_N_Extrusion repo](https://github.com/HarveyLijh/Text_Engraving_N_Extrusion); [canvas bump-map engraving snippet](https://stackoverflow.com/questions/42701493/three-js-fast-text-engraving); [Niall Arnfield's same-configurator-three-engines demos and adapters](https://niallarnfield.com/threejs-vs-babylonjs-vs-playcanvas/); [model-viewer AR + variant examples](https://modelviewer.dev/examples/augmentedreality/).

### Inferences: MVP hour estimate (one senior dev + part-time artist)
| Workstream | Hours |
|---|---|
| Project setup, R3F scene, camera, lighting, env, performance baseline, WebGL fallback | 40–60 |
| Parametric shape engine (extrude + bevel + base, 20–40 shapes as data, face groups, rock-pitch) | 80–120 |
| Text engine (canvas layout, fonts, per-face normal/roughness/albedo, curved lines, editing UI) | 80–120 |
| Emblems (SVG → map stamps, placement and scaling, library of 100–300 items) | 40–60 (+ emblem licensing/drawing) |
| Laser-etch photo pipeline + crop UI | 30–50 |
| Granite library (25–40 colours: capture, tile, KTX2) + rock-pitch/normal sets | 40–80 (artist) |
| Configurator UI/UX (steps, mobile sheet UI, accessibility) | 80–120 |
| Pricing rules engine (JSON schema, client + server eval, tests) | 30–50 |
| Save/share, PNG + PDF proof | 40–60 |
| Lead capture, email, HubSpot/GHL/Zapier webhooks | 30–50 |
| Multi-tenant backend, auth, theming, custom domains, embed snippet, WP plugin wrapper | 80–120 |
| Dealer admin (prices, catalog toggles, leads list) | 60–100 |
| QA on devices (iOS Safari, Android Chrome, low-end Android), analytics, launch | 40–60 |
| **Total** | **≈ 670–1,050 h** |

- At $75–$150/h (US agency), that is about $50k–$155k. At $40–$60/h (nearshore), about $27k–$63k. A lean MVP (single product family, 10 shapes, no admin UI, prices in JSON) could be about 300–400 h.
- v2 (AR, cemetery-photo compositing, companion monuments, payments, CSV import, AI features): another 300–600 h.
- **Hosting (inference, based on typical published CDN and serverless pricing, not re-verified this session):** static bundle and textures on Cloudflare Pages/R2 or Vercel + Bunny CDN, a Supabase or Neon Postgres ($0–$25/mo to start), Postmark or SES email (about $15/mo for 10k emails), and PDF rendering via serverless Chromium (pennies per proof). That totals about $50–$200/mo up to roughly 50 dealers. Per-session bandwidth of about 3–6 MB × 10k sessions/mo ≈ 30–60 GB/mo, which costs about $0–$5 on R2/Bunny.
- **Ongoing per dealer:** about 2–6 h onboarding (logo, prices, catalog toggles), about $1–$5/mo in infrastructure, plus support. Annual maintenance is about 10–20% of the build cost (three.js upgrades roughly monthly, browser changes, new shapes and colours).
- **Suggested white-label pricing to dealers (inference):** $500–$1,500 setup plus $99–$299/mo, or bundled into an SEO/website retainer.

### Gaps
- No open-source **headstone-specific** configurator was found on GitHub or CodePen in this session. A targeted GitHub search for "headstone three.js" would be a worthwhile follow-up.
- No independent (non-vendor) survey of configurator build costs was found.

---

## 7. SEO and performance for a 3D-heavy site

### Takeaway
Keep 3D off the critical path. Server-render the content (shape and colour guides, dealer info, pricing explanations, FAQs) in HTML. Show a static poster image (WebP/AVIF) as the LCP element. Load the three.js bundle and textures only on interaction or when the section is visible. Add Product/Offer and LocalBusiness structured data. Each tenant's landing pages, not the canvas, are what rank.

### Cited Findings
- Bundle weight matters for marketing pages: "For a marketing site or a product page where every kilobyte affects load time, this gap matters." — [Peter Csipkay](https://www.petercsipkay.com/blog/threejs-vs-babylonjs/)
- The pattern "Loads the interactive engine only when you choose to explore", with a poster image first, is used in the engine-comparison article's embeds. — [Niall Arnfield](https://niallarnfield.com/threejs-vs-babylonjs-vs-playcanvas/)
- model-viewer supports a `poster` attribute (an image shown before the model loads) and `touch-action="pan-y"` so page scroll keeps working on mobile. — [modelviewer.dev AR examples](https://modelviewer.dev/examples/augmentedreality/)
- KTX2 cuts GPU memory 4–8x and download 2–4x vs PNG/JPG. — [Paradowski](https://paradowski.com/stories/introducing-zencompress-for-gltf)
- The niche's existing ranking pages are content-heavy guides ("Guide, Sizes, Wording, Photos"; "Headstone Shapes and Templates") around a designer tool. — [HeadstonesDesigner home](https://headstonesdesigner.com/); [shapes page](https://headstonesdesigner.com/headstones-shapes.html)
- Core Web Vitals "good" thresholds are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile (not re-verified this session). — [web.dev Web Vitals](https://web.dev/articles/vitals)

### Inferences: performance budgets
- **Initial page (before 3D):** under 150 KB JS, poster image under 120 KB (AVIF/WebP, sized), LCP under 2.0 s on 4G mid-tier Android, CLS 0 (fixed aspect-ratio container).
- **Configurator bundle (lazy):** three + R3F + drei subset ≈ 250–400 KB gzip. Use a dynamic `import()` on a "Design your headstone" click or an IntersectionObserver.
- **First 3D frame:** under 2.5 MB total transfer: shape geometry is code (~0 KB); granite albedo KTX2 2K ≈ 200–400 KB; shared normal/roughness ≈ 300–600 KB; HDRI ≈ 0.5–1.5 MB; fonts as WOFF2 ≈ 30–80 KB each, loaded on demand. Then lazy-load other colours on hover or selection.
- **Runtime:** 60 fps desktop, at least 30 fps on a 3-year-old mid-range Android. Cap DPR at 1.5–2 on mobile, render on demand (`frameloop="demand"` in R3F) instead of continuously, which saves battery and INP. Keep under 50 draw calls and under 100k triangles. Run CSG and image-etch processing in Web Workers so INP stays under 200 ms while typing.
- **SEO architecture:** an SSR or SSG framework (Next.js, Astro or WordPress) for the marketing pages. The configurator lives at `/design` with crawlable HTML intro text, an H1, an FAQ and links to shape and colour pages. Each granite colour and shape gets its own indexable page with real photos, which also captures long-tail "India Red headstone" queries. Saved-design share URLs should be `noindex`.
- **Structured data:** `LocalBusiness` (or a more specific type) with NAP, geo and opening hours per dealer. `Product` with `offers` (`priceSpecification` or `AggregateOffer` with lowPrice and highPrice, e.g. "from $1,295") on shape and colour pages. `FAQPage` remains valid markup but has limited rich-result eligibility (not re-verified this session). Each tenant needs its own domain or subdomain and its own Google Business Profile link-up.
- **Iframe embed caveat:** content inside an iframe is credited to the iframe host, not to the dealer site. Keep the SEO content on the dealer's page and only the interactive canvas in the iframe, or use a script-tag widget that renders into the dealer's DOM.

### Gaps
- No case study was found that measured Core Web Vitals or rankings before and after adding a WebGL configurator.
- Google's current guidance on FAQ/HowTo rich-result eligibility should be verified for 2026.

---

## 8. AI possibilities in 2025–2026

### Takeaway
High-value, low-risk AI uses for an MVP+ are epitaph and verse suggestions (LLM), photo cleanup and upscaling for etching, and AI layout suggestions. Text-to-3D is not mature enough to generate sellable monument geometry, but it could help create emblem concept art or sculpted add-ons that an artist then finalises.

### Cited Findings
- Vectary's plans now bundle "Studio + Canvas AI" with monthly credits, quoted as "up to 300 images or 120 3D models per month" on Starter and "up to 4,000 images or 1,600 3D models" on Team. This shows text/image-to-3D is now commoditised in configurator tooling. — [Vectary pricing](https://www.vectary.com/pricing/)
- Zakeke documents a pricing hook in its 3D configurator library (`useZakeke` returns `price`). This is relevant to how SaaS exposes price to custom UI, not to AI. — [Zakeke docs](https://docs.zakeke.com/docs/End-user-UI/3D-Configurator-Library-Documentation/Learn/price)

### Inferences
- **AI epitaphs/inscriptions:** a "Help me write" button that calls an LLM API with tone (religious, humorous, simple), relationship and character-limit constraints (line length must fit the face at the chosen font size, which the layout engine can verify). Cost is a fraction of a cent per request. Add guardrails: no names invented, and the family always edits. This is a strong conversion and engagement feature and differentiates from existing monument designers.
- **Photo enhancement for etching:** background removal, face restoration or upscaling, and old-photo scratch repair before the etch-preview step. Use hosted APIs (for example Replicate-hosted restoration or upscaling models, or the remove.bg / Clipdrop class) at about $0.01–$0.10 per image, or on-device segmentation (MediaPipe / ONNX Runtime Web). The dealer's laser artist still does final prep. Label the result as "preview".
- **AI design suggestions:** "Suggest a design" from a short questionnaire (hobbies, faith, veteran status) → an LLM picks shape, colour, emblems and layout from the tenant's **own catalog** (structured output against the catalog JSON). This is low risk because it only selects existing items.
- **Text-to-3D / image-to-3D** (Vectary AI, Meshy, Tripo, etc.): output is generally not production-clean for CNC or sandblast stencils. It could be used internally to prototype emblem or sculpture GLBs. Not recommended in the customer flow.
- **AI-generated emblem art:** an image model produces line art from a prompt ("fishing boat at sunrise"), which is vectorised (potrace) into an SVG stencil preview. This is high appeal, but needs dealer approval and IP care.
- **Sensitivity:** grieving users. Keep AI opt-in, use gentle language, and never auto-send AI output to the dealer without confirmation.

### Gaps
- No sources were found in this session showing monument dealers or competitors already using AI epitaph generators or etch-photo AI. Market adoption is unverified.
- Per-call pricing for specific restoration and upscaling APIs was not checked this session.
- Quality of 2026 text-to-3D tools for stone-carving-style relief was not evaluated.

---

### Source-quality notes for the report writer
- The CPQ3D cost guide is written by a configurator vendor that promotes its own pay-per-quote model. Its competitor estimates are drawn from "public information, G2/Capterra reviews, and Reddit threads", so treat them as indicative.
- The Shopify "94% conversion lift" for 3D/AR content ([Shopify changelog](https://changelog.shopify.com/posts/shop-adds-3d-and-augmented-reality-ar-previews)) is widely repeated. Visuality notes it was published (2022) "without a published methodology" ([Visuality](https://visuality.fr/en/article/augmented-reality-roi-figures-case-studies)). It reflects e-commerce at large, not considered purchases like memorials. CPQ3D's quote-to-order uplift claim (8–12% → 20–35%) is unsourced vendor marketing.
- The Zakeke price ranges conflict between sources, as noted above.
