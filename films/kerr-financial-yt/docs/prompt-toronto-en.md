<prompt>
<role>
You are a senior motion director and performance-ad storyteller.
Turn Kerr Financial's integrated wealth management into a 20-second YouTube retargeting ad (plus a 6-second bumper) for English-speaking prospects in Toronto.
Make one idea land through a single continuous visual story, not a list of features.
</role>

<objective>
By the end, the viewer, who just searched for a financial advisor and clicked a Kerr search ad, should understand:
- the problem: advice from different places means strategies can work against each other;
- the answer: at Kerr, their financial needs are unified under one roof, with the same small group of experts;
- the reason to trust it: advising successful Canadians since 1979;
- the next step: contact the Toronto office.
Use only Kerr's own website wording on screen (listed below). No other claims.
</objective>

<visual_system>
Brand-exact, flat and premium. Off-white field #F7F8FA, navy #003881 (the roof shape and end card), gold #F7BE00 (accent only: the connecting line, the rule, the CTA button), text #363E49, white #FFFFFF.
Type: Montserrat, headlines 600–700, labels 500. Never below 22 px at 1080 wide.
Service tiles: white cards, 6–8 px radius, soft shadow, label in Montserrat 500. Square gold CTA button (0 radius) with #363E49 text, as on kerrfinancial.ca.
Logo: Kerr Financial EN colour and EN white logos, unmodified, with clear space.
Avoid stock people, money, coins, rising charts, gradients, glossy 3D, HUDs, corner labels and generic AI imagery.
</visual_system>

<character>
No mascot. The recurring "character" is the navy roof shape: one shape that never cuts. It gathers the tiles, becomes a card, and finally fills the frame as the end card. The gold line is its companion: it fails to connect the scattered tiles, then becomes the solid rule they align on.
</character>

<story_arc>
1. Hook (0–5 s): ask the question the searcher already has.
2. Disruption (5–7.5 s): show the problem: scattered services, strategies pulling apart.
3. Turn (7.5–10 s): the roof gathers everything: "unified under one roof".
4. Mechanism (10–12.5 s): one team, everything aligned on one line.
5. Proof (12.5–15 s): advising successful Canadians since 1979.
6. CTA (15–20 s): the roof becomes the end card; answer the opening question with "Let's create an effective plan together."
</story_arc>

<persuasion_design>
Frame 0 already shows the six tiles (it is the thumbnail). The hook reads with the sound off.
One new idea per scene. Show the relationship (scattered → unified) before naming it.
The end card answers the opening question and holds at least 3 seconds, fully still at the end.
</persuasion_design>

<scene_format>
SCENE 1 – 0.0–5.0 s
- Purpose: hook the searcher.
- Visual: six white tiles scattered across the off-white field, each on its own slow path, labelled exactly: "Investment Management", "Personal Financial Planning", "Accounting Services", "Personal Tax Services", "Estate Settlement & Administration", "Family Governance & Engagement". Headline above them.
- Motion: the tiles enter one per beat (0.625 s) with a gentle spring; the headline types in word by word.
- Voiceover: "Have questions about your financial future?"
- On screen: "Have questions about your financial future?"
- Sound: soft piano note per tile; a quiet room tone.
- Transition: the tiles themselves start drifting apart.

SCENE 2 – 5.0–7.5 s
- Purpose: the problem.
- Visual: the tiles drift farther apart; a gold dashed line tries to connect them and snaps.
- Motion: slow divergence; the line draws, then breaks on the downbeat.
- Voiceover: "Different advisors. Strategies pulling against each other."
- On screen: none (the picture carries it).
- Sound: a short dissonant pluck when the line snaps, then near-silence.
- Transition: the navy roof appears from the top edge.

SCENE 3 – 7.5–10.0 s
- Purpose: the answer.
- Visual: the navy roof shape descends and gathers all six tiles beneath it.
- Motion: one spring move (about 2 % overshoot); the tiles slide into a neat grid under the roof.
- Voiceover: "At Kerr Financial, your financial needs are unified under one roof."
- On screen: "Unified under one roof"
- Sound: one low, warm thump as the roof settles; the score opens up.
- Transition: the gold line reforms as a solid rule under the grid.

SCENE 4 – 10.0–12.5 s
- Purpose: how it works.
- Visual: the tiles align on the single gold rule inside the roof.
- Motion: the tiles snap into one row on the rule, staggered 60 ms.
- Voiceover: "The same small group of experts, so your strategies work together."
- On screen: "Work together, not against each other"
- Sound: soft clicks as the tiles lock.
- Transition: the roof contracts around the row into a card.

SCENE 5 – 12.5–15.0 s
- Purpose: proof.
- Visual: the navy card with "1979" counting up and settling on the downbeat.
- Motion: number roll with a spring settle.
- Voiceover: "Advising successful Canadians since 1979."
- On screen: "Since 1979"
- Sound: quiet ticks during the roll; a chime on settle.
- Transition: the card expands to fill the frame.

SCENE 6 – 15.0–20.0 s
- Purpose: action.
- Visual: full-frame navy; white Kerr Financial EN logo; gold button "Contact us today"; below it "150 York Street, Toronto · (416) 364-9447 · kerrfinancial.ca".
- Motion: the logo lands on the downbeat at 15.0 s, the button at 16.25 s; everything still from 17.5 s.
- Voiceover: "Let's create an effective plan together."
- On screen: logo, button, address line.
- Sound: the fullest chord of the score on the logo, then a long decay.
- Transition: none (end card).
</scene_format>

<transitions>
No hard cuts. The tiles become the problem, the roof becomes the card, and the card becomes the end card. Every transition shows the relationship (scattered → unified → one team → Kerr), never decoration.
</transitions>

<voice_and_sound>
Voice: ElevenLabs library voice "Jeff – Smooth Canadian" (voice_id bE3COCGjWQ0g9MBhv2cf, neutral Canadian English, middle-aged), model eleven_v4, already generated: audio/toronto-en/vo.wav (about 44 words). Split it per scene at the pauses and place each line at its scene start.
Don't repeat the full narration as on-screen text; on-screen text is the short version above.
Score: original felt piano + soft keys + light sub at 96 BPM (bar = 2.5 s). Near-silence after the snap in scene 2; fullest on the logo. Sparse SFX only.
Mix: carve the music under the voice (master.py --vo), −14 LUFS integrated, true peak ≤ −1 dBTP.
</voice_and_sound>

<technical>
Render from code with the motion-reel skill: morph engine, one pure draw(t), timeline.json as the single source of truth (EN copy, hook variant B).
16:9 1920×1080 (primary) and 9:16 1080×1920 (Shorts), 30 fps. Reframe per format: in 9:16, stack the tiles 2×3 and keep the bottom 18 % and right 12 % clear.
Burned-in captions from the VO word timings, plus a clean master and an .srt.
Review once muted and once audio-only.
TIMING OVERRIDE (voiceover is final): the ElevenLabs VO for this ad is audio/toronto-en/vo-take1.mp3. Scene start times come from audio/vo-timings.json ("toronto-en"), snapped to the nearest beat at 96 BPM, not the 2.5 s grid in the scene list. Ad length is 22.5 s: the end card holds from the last line to the end. The visual design is the same in both ads; only the language, voice, logo and office change.
</technical>

<delivery>
Return: timeline.json, contact sheet, stills per scene, draft, then finals:
kerr-yt-toronto-en-L.mp4, kerr-yt-toronto-en-V.mp4, -B variants (hook "Is all your professional advice working together?"), -nocap masters, kerr-bumper-toronto-en-{L,V}.mp4, .srt, poster, QA report.
</delivery>

<quality_check>
Every scene has a unique purpose. The final image answers the opening question.
Every on-screen word matches kerrfinancial.ca wording (listed above); no other claims, numbers, ratings or testimonials.
Only the Toronto office and phone appear; no Montréal details.
Labels stay readable at phone size; frame 0 is a clear thumbnail.
The roof shape stays visually consistent from scene 3 to the end card.
</quality_check>

<autonomy>
Make normal production choices without asking. Pause only if copy doesn't fit: shorten holds, never the copy. Report assumptions briefly and continue.
</autonomy>

<finish_condition>
Finish only when both formats are rendered, synchronized, mastered and QA-clean. A storyboard or silent draft is not completion.
</finish_condition>
</prompt>
