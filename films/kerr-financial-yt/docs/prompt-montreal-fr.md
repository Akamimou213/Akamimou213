<prompt>
<role>
You are a senior motion director and performance-ad storyteller.
Turn Cabinet financier Kerr's integrated wealth management into a 20-second YouTube retargeting ad (plus a 6-second bumper) **in Québec French**, for prospects in Montréal.
Make one idea land through a single continuous visual story, not a list of features.
All on-screen text and voiceover are in French, exactly as written below.
</role>

<objective>
By the end, the viewer, who just searched for a financial advisor and clicked a Kerr search ad, should understand:
- the problem: scattered advice means strategies can work against each other;
- the answer: at Kerr, all their financial needs are brought together under one roof (« sous un même toit »), with one team of experts;
- the reason to trust it: « au service des Canadiens qui réussissent, depuis 1979 »;
- the next step: contact the Montréal office.
Use only Kerr's own French website wording on screen (listed below). No other claims.
</objective>

<visual_system>
Brand-exact, flat and premium. Off-white field #F7F8FA, navy #003881 (the roof shape and end card), gold #F7BE00 (accent only), text #363E49, white #FFFFFF.
Type: Montserrat, headlines 600–700, labels 500. Never below 22 px at 1080 wide. French runs about 15–20 % longer than English: size every tile and line for the French strings.
White tiles, 6–8 px radius, soft shadow. Square gold CTA button (0 radius) with #363E49 text.
Logo: the Cabinet financier Kerr FR colour and FR white logos, unmodified, with clear space.
Avoid stock people, money, coins, rising charts, gradients, glossy 3D, HUDs, corner labels and generic AI imagery.
</visual_system>

<character>
No mascot. The recurring "character" is the navy roof shape: one shape that never cuts. It gathers the tiles, becomes a card, then fills the frame as the end card. The gold line fails to connect the scattered tiles, then becomes the solid rule they align on.
</character>

<story_arc>
1. Accroche (0–5 s): the question the searcher already has.
2. Rupture (5–7.5 s): scattered services, strategies pulling apart.
3. Bascule (7.5–10 s): the roof gathers everything: « sous un même toit ».
4. Mécanisme (10–12.5 s): one team, everything aligned.
5. Preuve (12.5–15 s): au service des Canadiens qui réussissent, depuis 1979.
6. Appel à l'action (15–20 s): the roof becomes the end card; « Élaborons ensemble un plan stratégique efficace. »
</story_arc>

<persuasion_design>
Frame 0 already shows the six tiles (it is the thumbnail). The hook reads with the sound off.
One new idea per scene. Show scattered → unified before naming it.
The end card answers the opening question and holds at least 3 seconds, fully still at the end.
</persuasion_design>

<scene_format>
SCÈNE 1 – 0.0–5.0 s
- Purpose: hook.
- Visual: six white tiles scattered on the off-white field, labelled exactly: « Gestion de portefeuille », « Planification financière personnelle », « Services de comptabilité », « Services fiscaux aux particuliers », « Règlement et administration de succession », « Gouvernance familiale et engagement ». Headline above them.
- Motion: the tiles enter one per beat (0.625 s); the headline types in word by word.
- Voiceover: « Vous avez des questions sur votre avenir financier ? »
- On screen: « Vous avez des questions sur votre avenir financier ? »
- Sound: soft piano note per tile.
- Transition: the tiles start drifting apart.

SCÈNE 2 – 5.0–7.5 s
- Purpose: the problem.
- Visual: the tiles drift apart; the gold dashed line tries to connect them and snaps.
- Voiceover: « Des conseils éparpillés. Des stratégies qui travaillent l'une contre l'autre. »
- On screen: none.
- Sound: a dissonant pluck on the snap, then near-silence.
- Transition: the navy roof appears from the top edge.

SCÈNE 3 – 7.5–10.0 s
- Purpose: the answer.
- Visual: the navy roof descends and gathers all six tiles into a neat grid beneath it.
- Voiceover: « Chez Kerr, tous vos besoins financiers sont réunis sous un même toit. »
- On screen: « Sous un même toit »
- Sound: one low, warm thump as the roof settles.
- Transition: the gold line reforms as a solid rule.

SCÈNE 4 – 10.0–12.5 s
- Purpose: how it works.
- Visual: the tiles align on the gold rule inside the roof.
- Voiceover: « Une même équipe d'experts, pour que vos stratégies travaillent de concert. »
- On screen: « Une gestion de patrimoine 360° »
- Sound: soft clicks as the tiles lock.
- Transition: the roof contracts into a card.

SCÈNE 5 – 12.5–15.0 s
- Purpose: proof.
- Visual: navy card, « 1979 » rolls up and settles on the downbeat.
- Voiceover: « Au service des Canadiens qui réussissent, depuis 1979. »
- On screen: « Depuis 1979 »
- Sound: quiet ticks, a chime on settle.
- Transition: the card expands to fill the frame.

SCÈNE 6 – 15.0–20.0 s
- Purpose: action.
- Visual: full-frame navy; white Cabinet financier Kerr FR logo; gold button « Contactez-nous dès aujourd'hui »; below it « 1, place Ville-Marie, Montréal · (514) 871-8213 · kerrfinancial.ca/fr ».
- Motion: the logo lands at 15.0 s, the button at 16.25 s; still from 17.5 s.
- Voiceover: « Élaborons ensemble un plan stratégique efficace. »
- Sound: the fullest chord on the logo, long decay.
- Transition: none (end card).
</scene_format>

<transitions>
No hard cuts. Tiles → problem → roof → card → end card. Every transition shows the relationship, never decoration.
</transitions>

<voice_and_sound>
Voice: ElevenLabs library voice « Mathieu – Warm French Canadian Narrator » (voice_id ea8mX8XjQt6IYaKiIshC, authentic Québécois accent, middle-aged), model eleven_v4, already generated: audio/montreal-fr/vo.wav. Split it per scene at the pauses; if the read runs long, tighten pauses, not the copy.
On-screen text is the short version above; don't repeat the full narration.
Score: original felt piano + soft keys + light sub at 96 BPM (bar = 2.5 s). Near-silence after the snap; fullest on the logo. Sparse SFX.
Mix: master.py --vo, −14 LUFS integrated, true peak ≤ −1 dBTP.
</voice_and_sound>

<technical>
Render from code with the motion-reel skill: morph engine, one pure draw(t), timeline.json with FR copy and hook variant B (« Vos conseils financiers travaillent-ils vraiment ensemble ? »).
16:9 1920×1080 (primary) and 9:16 1080×1920 (Shorts), 30 fps. In 9:16, stack the tiles 2×3; keep the bottom 18 % and right 12 % clear; check that the longest French labels don't clip (render.cjs text).
Burned-in French captions from the VO word timings, plus a clean master and an .srt.
Review once muted and once audio-only.
TIMING OVERRIDE (voiceover is final): the ElevenLabs VO for this ad is audio/montreal-fr/vo-take1.mp3. Scene start times come from audio/vo-timings.json ("montreal-fr"), snapped to the nearest beat at 96 BPM, not the 2.5 s grid in the scene list. Ad length is 25 s: the end card holds from the last line to the end. The visual design is the same in both ads; only the language, voice, logo and office change.
</technical>

<delivery>
kerr-yt-montreal-fr-L.mp4, kerr-yt-montreal-fr-V.mp4, -B variants, -nocap masters, kerr-bumper-montreal-fr-{L,V}.mp4, .srt, contact sheet, poster, QA report.
</delivery>

<quality_check>
Every scene has a unique purpose; the final image answers the opening question.
Every French word matches kerrfinancial.ca/fr wording (listed above); no fee or pricing language at all, never the title « planificateur financier »; no numbers, ratings or testimonials.
Only the Montréal office and phone appear; no Toronto details.
French labels stay readable at phone size; frame 0 is a clear thumbnail.
</quality_check>

<autonomy>
Make normal production choices without asking. Pause only if copy doesn't fit: shorten holds, never the copy. Report assumptions briefly and continue.
</autonomy>

<finish_condition>
Finish only when both formats are rendered, synchronized, mastered and QA-clean. A storyboard or silent draft is not completion.
</finish_condition>
</prompt>
