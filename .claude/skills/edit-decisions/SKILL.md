---
name: edit-decisions
description: Use when judging, fixing or planning individual cuts in any video (footage, UI or motion graphics) and the reason for a cut is unclear - a cut feels jarring, a pause feels long, a joke or number doesn't land, features feel like a list, a transition looks fake, effects sound busy, reverb is muddy, a before/after looks like two objects, or a launch script opens slowly.
---

# Edit decisions

Every cut, pause, sound and hold needs a job. Name the job, take the choice out, and see what breaks. If nothing breaks, leave
it out.

**What this rests on.** Rules marked *Seen* were checked against real cuts, taken apart in `reference/cuts-seen.md`. The other
rules come from one-line takeaways: 16 YouTube videos (01-16) could not be opened. `reference/sources.md` has the status of each
link. The why, skip and spot lines are our reasoning. Don't quote them as what a creator said.

Numbers (frames, holds, LUFS, beat maths) live in `motion-reel/reference/craft.md` and `beat-sync-editing`. If this file and
`craft.md` disagree, `craft.md` wins.

## Judge one cut

Look at both sides of it, then listen to one second either side. `motion-reel/scripts/refscan.sh` writes a strip for each hard
cut. It finds nothing in films that morph or whip between scenes: take the join's time from the contact sheet or `timeline.json`
and make the strip yourself (0.4 s either side, 8 frames):

```bash
T=13.85; ffmpeg -v error -y -ss $(echo "$T-0.4" | bc) -t 0.8 -i film.mp4 -vf "fps=10,scale=320:-2,tile=8x1:padding=4" -frames:v 1 cut-$T.png
```

Fill in every line:

```
CUT      time, shot A -> shot B
JOB      what the viewer learns or feels because of this cut
A SIDE   where the eye is, what is moving, which way, how fast, what is heard
B SIDE   the same four things
PULL     the one thing that carries the eye across: position | motion | shape | gesture | gaze | sound | cause | question
REMOVE   play it without the choice: what breaks? "nothing" = take it out
VERDICT  keep | change to ... | cut
```

PULL is one thing you can point to in both sides. If you can't name it, either A and B share nothing (fix the match, or let sound
lead) or the jump is on purpose (put it on a bar hit and say so).

A check on stills can't hear anything. If you only saw frames, write "sound not checked" in both sides.

Example, two joins from our own Drumee v4 ad (seen as frames, sound not checked):

```
CUT      4.25, scattered tools -> logo                 | 13.85, chat becomes a task -> security settings
JOB      the scattered tools become one product        | adds a second claim
A SIDE   six icons at the edges, still, then pull in   | eye on the new task card, lower right; card whips left
B SIDE   logo grows where the icons meet, centre       | new card enters from the right, eye must go to its top left
PULL     motion: the icons themselves lead to the logo | motion only: same direction, but no shared object or question
REMOVE   the logo appears from nowhere                 | nothing: the two scenes could swap or stand alone
VERDICT  keep                                          | change to a link (05): the task is about unannounced pricing -> who can see it?
```

Both joins move smoothly. Only the first one means something. Smooth is not a reason.

## Find the problem

| What you notice | Go to |
|---|---|
| An action drags, or the same step shows twice | 01 |
| On the beat, but it feels late | 02 |
| A joke or surprise lands flat | 03 |
| Dead air, or a line lost its meaning after tightening | 04 |
| Features feel like a list | 05 |
| The camera moves for no reason | 06 |
| The eye has to search after a cut | 07, 20 |
| A fast section stops dead, or the title is missed | 08 |
| A flash looks like a white frame | 09 |
| Before and after look like two different things | 10 |
| The eye goes to the wrong place in the frame | 11 |
| Sound is busy, or the voice is hard to follow | 12, 15 |
| Uneven cuts feel random | 14, 16 |
| Everything is loud, so nothing stands out | 13 |
| The opening is slow, or it's unclear what the product does | 17 |
| It looks clean but forgettable | 18 |
| A callback adds nothing | 19 |
| A price or language change means a new shoot | 21 |
| A big number passes unnoticed | 22 |

## Pacing and story

**01 Compress an action.** Skip the repeated steps; keep the same object in view, or make each shot the result of the last.
- Remove it: every step plays out, or the link vanishes and the viewer has to work out where they are.
- Works because: the shared object, or the cause and effect, proves it is one action, so the viewer fills in the missing time.
- Seen: ignition key, gear lever, road at speed, in under a second. No shared object; cause and effect carried it.
- Skip when: the steps are the proof (a tutorial, "it takes two clicks", a safety step).
- Spot it: mute the clip and name the object in each shot. A shot with neither the object
  nor a cause from the shot before, or two shots showing the same step, is the problem.

**02 Cut early so the action hits the beat.** The contact lands on the beat, so the cut comes before it.
- Remove it: the cut takes the beat and the hit arrives after it, so it feels late.
- Works because: people feel the impact as the event, not the edit.
- Skip when: the new picture is itself the hit (a drop, a hard reveal), or there is no contact.
- Spot it: mark the contact frame, not the cut. If cuts sit on beats and contacts sit after them, slide the clips earlier.

**03 Set a pace, then break it for the punchline.** A steady rhythm first, then one interruption.
- Remove it: with no steady pace there is nothing to break, and the joke is just another cut.
- Works because: the pattern makes a prediction and the joke is the prediction failing.
- Skip when: the pattern hasn't had about three repeats, or the message needs trust more than a laugh.
- Spot it: write down the shot lengths before the line. If they already vary, even them out first.

**04 Cut the pause, then test the meaning.** Tighten it, play the line, and put the pause back if the line now says something else.
- Remove it: blanket silence removal turns doubt, irony or weight into plain information.
- Works because: some pauses are empty and some are part of the sentence. Only a comparison tells you which.
- Skip when: the pause is a breath, a search for a word, or sits between unrelated thoughts. Then just cut it.
- Spot it: play both versions to someone and ask what the speaker meant. Different answers mean the pause stays. Run this after
  `cut-silences`.

**05 Let one feature create the need for the next.** Feature A leaves a visible problem that feature B solves. Example: the song is too
loud, then a voice command turns it down.
- Remove it: the script becomes "and also", and any feature could be dropped or moved unnoticed.
- Works because: the viewer wants the answer before the feature appears.
- Skip when: there is one feature, or the problem would have to be invented.
- Spot it: join the scenes with "so" or "but". Where only "and" fits, the link is missing. Swap two scenes: if nothing breaks,
  there was no chain.

## Motion and focus

**06 Give the camera a reason.** Cue, look, then move: a sound off screen, the person looks, the camera follows.
- Remove it: the camera seems to know the future and the pan reads as an effect.
- Works because: the viewer wants to look there before the camera goes.
- Skip when: the move follows something already moving, or it is a slow push for mood.
- Spot it: ask "who wanted to look there?" at the first frame of the move. No answer means it needs a cue. In UI films the cue is a
  click, a ping or a cursor.

**07 Match the main shape.** Same place, same size, across fast cuts. With nothing to match, hold one line of text still over them.
- Remove it: the eye has to search again in each shot, and at that speed it never finds it.
- Works because: the eye stays still while the content changes, so the change is what gets noticed.
- Seen: a photo cuts to its own outline as a drawing; one sentence stays put over four unrelated places.
- Skip when: shots hold long enough to search, the shapes are unrelated in meaning, or a jolt is wanted.
- Spot it: overlay A's last frame on B's first at 50%. Two separate shapes means move or scale one of them.

**08 Match speed across the cut, then slow for the title.**
- Remove it: a speed jump at the cut shows the seam, and a title at full speed isn't read.
- Works because: equal speed hides the cut and the slowdown says "read this".
- Skip when: the stop is the point (a freeze, a slam), or no text or product follows.
- Spot it: measure how far the main thing moves per frame on each side. Then read the title aloud once: if it leaves first, slow
  earlier.

**09 Let the picture show through the flash.** The face stays faintly visible at the brightest frame.
- Remove it: a plain white frame reads as a gap or an error.
- Works because: real light overexposes a scene; it doesn't replace it.
- Skip when: the style is flat graphics, or a hard blank is the idea. Avoid repeated flashes: more than three a second can trigger
  seizures.
- Spot it: step to the brightest frame. Pure white with no shape in it is the problem.

**10 Line up before and after.** Same outline, angle and size, so only the change changes.
- Remove it: it looks like two different objects and the claim loses its proof.
- Works because: the outline says "same thing", which leaves the repair as the only difference.
- Skip when: the change is the shape itself, or the two were never the same object. Then don't imply that they were.
- Spot it: overlay the two and flick between them. If the outline jumps, align it. Never adjust the result itself to flatter it.

**11 Mute nearby colours so one stands out.**
- Remove it: several strong colours compete and the eye picks the wrong one.
- Works because: contrast is relative. Lowering the rest does more than boosting the subject.
- Skip when: the frame is about variety, or muting would change skin tones or a brand or product colour.
- Spot it: blur the frame heavily. What you still see first should be the subject.

## Sound

**12 Solo the effects.** Mute voice and music, listen to effects alone, cut the ones that fight the action.
- Remove it: weak effects hide under the music and only show up as "busy".
- Works because: alone, each effect has to match something you can see.
- Skip when: never on a final mix. An effect without a visible source can stay if it sets up the next shot.
- Spot it: name the on-screen cause of each effect. No cause, wrong weight or wrong time: cut it.

**13 Drop the sound under the idea, bring it back on the answer.** Link 13 itself couldn't be opened and came without a takeaway.
This rule comes from three films in link 18 and from Beech in link 22.
- Remove it: a loud section has nothing to be louder than, and the key line competes with the music.
- Works because: the change in level is what gets noticed. Beech: his editing is "quite fast-paced", so a space is "a good
  opportunity to slow things down a little bit" and then bring it back.
- Seen: three films go quiet under one idea for 1.5 to 3.5 seconds, and all three come back exactly on a cut.
  In two of them that cut is the answer to the line.
- Skip when: the line before the gap isn't worth waiting on, or there is already a gap nearby. One or two per film.
- Spot it: look at the loudness over the whole film. A flat line means no moment was chosen. A dip that ends between cuts means
  the return is in the wrong place. The near-silence numbers are in `craft.md` § Sound.

**14 Run a steady pulse under uneven cuts.**
- Remove it: irregular cuts feel like mistakes.
- Works because: the ear keeps the time, so the picture is free to be uneven.
- Skip when: the music already has a clear beat, or the scene should feel unstable.
- Spot it: listen with your eyes closed. If you can't tap along, the cuts have nothing to sit on.

**15 Reverb on the tail only.** The first hit stays dry.
- Remove it: reverb smears the attack and the hit sounds soft, far away and late.
- Works because: the attack carries timing, the tail carries space.
- Skip when: the sound should be distant, or it is a pad with no attack.
- Spot it: compare the first 50 ms with and without reverb. If the hit gets duller, split the sound and send only the end.

**16 One unbroken sound over several angles of one move.**
- Remove it: sound restarts at each cut and one move becomes three.
- Works because: the ear hears one event, so the eye accepts the angles as one.
- Skip when: the angles are different events or times, or each cut should hit.
- Spot it: look at the waveform at each cut. A dip or a new attack in the middle of one move is the problem.

14 holds *different* shots together with a pulse. 16 holds *one move* together with one sound.

## Launch films

**17 Open on the chore, end on the control.** Show the task the buyer wants gone, then the exact control that ends it.
- Remove it: the film opens on a claim and nobody sees the product work.
- Works because: relief needs a pain first, and the control is the proof.
- Skip when: buyers don't know they have the problem yet (use the explainer rules in `craft.md`), or the news is the hook.
- Spot it: mute the first 5 seconds. Can a stranger name the chore? Can they point to the button that ended it?

**18 Add texture only while it stays legible.** Compare clean text with a printed and rescanned version.
- Remove it: clean screens look like everyone else's. Too much texture and nobody reads it.
- Works because: a physical surface stands out against digital work, but only if the words still arrive.
- Skip when: it is UI the viewer must trust or copy, small text, legal text or prices.
- Spot it: show both versions at phone size for the time they are on screen. Keep the roughest one that is still read in one go.

**19 Bring an earlier shot back, wider.** The second time shows what the first framing hid.
- Remove it: the story ends where it started, or the repeat looks like you ran out of footage.
- Works because: the viewer recognises it, so all attention goes to what is new.
- Skip when: the wider frame adds nothing, or the first shot was too short to remember.
- Spot it: say what the second showing tells you that the first didn't. No answer: cut it.

**20 Cut through one gesture.** Change location while the same movement continues, one stage further in each shot.
- Remove it: a new location needs its own setup and the energy drops.
- Works because: the eye follows the unfinished movement and accepts the new place.
- Seen: hands meet, grip, shake, hug: four pairs of people in four places, about a quarter of a second each.
- Skip when: the viewer must notice the new place first, or the gesture differs in direction, speed or stage.
- Spot it: line up the hand in A's last frame and B's first. If it goes back, repeats or jumps, trim until it continues.

**21 Keep graphics on their own layer.** Prices and text stay separate from the footage.
- Remove it: every price, language or offer change needs a new shoot or render.
- Works because: footage stays true for longer than offers do.
- Seen: in Beech's GTA film the news banner, phone screens and money card are separate Figma pieces on their own tracks.
- Skip when: the text is physically in the scene and must catch light or be touched. Then shoot a clean version too.
- Spot it: ask "what if the price changes tomorrow?" If the answer involves the camera, split the layers. Every market version
  (EN, FR) needs this.

**22 Start the counter just before the milestone, then hold.**
- Remove it: a count from zero is a wait, and a number that keeps moving is never read.
- Works because: the last stretch carries the tension and stillness makes the number land.
- Seen: $1,999,999,998, one digit moves, a short wait, then all roll to $2,000,000,000, still for about 0.7 s on black.
- Skip when: the number is small or needs explaining, or the size of the climb is the story.
- Spot it: pause at the final figure. If it moves, shares the frame with new motion or leaves before it is read, hold longer.

## Finish

1. List the cuts and fill in a card for the ones that carry the story: the opening, each feature, the payoff, the end.
2. Take out every choice whose REMOVE line says "nothing".
3. Watch once muted, once with eyes closed, once at phone size.
4. Hand over the list: time, problem, change, number of the rule used, and what was not checked.
