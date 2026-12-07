"""Builds docs/pdf/scripts.html for the review PDF (keep it simple: bullets, large type).
Usage: python3 -I build.py  then print with Playwright (see README in this folder's commit)."""
css = open('style.css').read()

def scene(t, see, say=None, txt=None):
    r = f'<div class="sc"><div class="t">{t}</div><div><p><b>See</b>{see}</p>'
    if txt: r += f'<p><b>Text</b>{txt}</p>'
    if say: r += f'<p><b>Hear</b>“{say}”</p>'
    return r + '</div></div>'

def page(title, length, idea, hook, scenes, changed, dense=False):
    return f'''<section class="page{' dense' if dense else ''}"><h2>{title}</h2><div class="len">{length}</div><p class="idea">{idea}</p>
<h3>First frame</h3><p class="hook">{hook}</p><h3>Scene by scene</h3>{''.join(scene(*s) for s in scenes)}
<h3>What changed</h3><ul>{''.join(f'<li>{c}</li>' for c in changed)}</ul><div class="foot">Drumee · Scripts v3</div></section>'''

P = [f'''<section class="page"><img class="logo" src="wordmark.svg"><h1>Ad scripts, v3</h1>
<p class="idea">The five Team US$1 ads, updated with Iris's notes. Each page gives the idea, the first frame, and what you see, read and hear, scene by scene.</p>
<h3>Order</h3><ul><li><b>C12 first</b> (priority)</li><li>C10, C08, C03 (test only), C11 (low priority)</li></ul>
<h3>Price wording</h3><ul><li>Button: <b>Start for US$1</b></li><li>Price: <b>Then US$29/month for up to 10 people</b></li><li>"Not per seat" is removed everywhere</li></ul>
<h3>Waiting on Teiv</h3><ul><li>Can share links have a <b>password</b>? Until he confirms, the ads show <b>expiry only</b></li></ul>
<h3>New voice-over needed</h3><ul><li>C12, C10 and C11 have new lines, so they need new takes</li></ul>
<h3>To fix</h3><ul><li>The landing page still says "Not per seat"</li></ul><div class="foot">Drumee · Scripts v3</div></section>''']

P.append(page('C12 · Not a help desk  ★ priority', 'About 15 seconds · voice-over (new take)',
 "The owner wanted a business, not to be everyone's helper. Each line: the real job, with the chore struck through.",
 'You started a business. Not a help desk.',
 [('0–3 s', 'Headline; "help desk" is struck through in violet', 'You started a business, not a help desk.'),
  ('3–5 s', 'Big "clients", strike on "file hunts", over the files screen', 'Run clients, not file hunts.'),
  ('5–7 s', 'Big "projects", strike on "reply chains", over a task card', 'Projects, not reply chains.'),
  ('7–9 s', 'Big "links", strike on "attachments", over the share card (expiry)', 'Send links, not attachments.'),
  ('9–12 s', 'Drumee logo + headline', "Drumee. Run your team's client work in one workspace.", "Run your team's client work in one workspace."),
  ('12–15 s', 'Logo and button on one line, price under it', 'Start for one dollar.', 'Start for US$1 · Then US$29/month for up to 10 people')],
 ['"Send links, not attachments" replaces "Share work, not your inbox"', 'End card no longer repeats US$1']))

P.append(page("C10 · Let's say you do", 'About 34 seconds · voice-over (new take) · long test',
 "The owner is the team's help desk. We show the workday after they try Drumee for US$1.",
 'Still the one answering every question?',
 [('0–3 s', 'Notifications pile up, one per beat', 'Still the one answering every question?'),
  ('3–5 s', 'One click sweeps them away', "Let's say you try Drumee for one dollar."),
  ('5–12 s', 'Create "Harbor Coffee" workspace, files drop in, chat beside them, a message becomes a task', 'You make one workspace for the team. The files go in. The chat sits right next to them. A message becomes a task,'),
  ('12–15 s', 'Share card: the expiry date lights up', 'and your client gets one link that expires when you say.'),
  ('15–20 s', 'Team chat, then "Nina Park joined Harbor Coffee"', "Pretty soon, nobody's asking you where the final file is. New hires find everything on day one."),
  ('20–23 s', 'Tool bills fold into one Team card', 'And the tool bills: one plan for the whole team.', 'US$29/month for up to 10 people'),
  ('23–30 s', "Phone lock screen, phone off. Teammates' avatars tick their tasks done", "You might even switch your phone off at dinner. Your team isn't waiting on you anymore."),
  ('30–34 s', 'Logo and button on one line', 'Drumee. Start for one dollar.', 'Start for US$1')],
 ['Opens straight on the pain', "Teammates tick tasks (no automation)", 'Expiry only, no password (until Teiv confirms)', 'Harbor Coffee / Nina Park, to match the statics'], dense=True))

P.append(page('C08 · Which one is final?', '8 seconds · music only · loops',
 'Every team has five "final" versions of the same file. With Drumee, everyone edits the same one.',
 'Which one is final?',
 [('0–8 s', 'A file list keeps scrolling: "Proposal_v2_final", "Proposal_FINAL(1)", "Proposal_USE-THIS"… A "final?" tag jumps from file to file on the beat', None, 'Which one is final?'),
  ('0–8 s', 'Under the list, always on screen', None, 'Co-edit Word files in the browser. One version for the team.'),
  ('0–8 s', 'Logo and button on one line, price under it', None, 'Start for US$1 · Then US$29/month for up to 10 people')],
 ['Word files only', 'Price line added']))

P.append(page('C03 · Every hire, another bill', '15 seconds · music only · test only',
 'Other tools charge for every new person. Drumee is one price for the team. (Cost angle, off the December client-work message, so it runs as a test.)',
 'Every hire, another bill.',
 [('0–5 s', 'Seat tiles stack up: "Designer +1 seat"…', None, 'Every hire, another bill. / Each one charges per person.'),
  ('5–8 s', 'More tiles pile up; each one adds a bill', None, None),
  ('8–11 s', 'All the tiles fold into one violet Drumee tile', None, 'Up to 10 people, one price.'),
  ('11–15 s', 'Logo and button on one line, price under it', None, 'Start for US$1 · Then US$29/month for up to 10 people')],
 ['"Up to 10 people, one price." replaces "Add a teammate without adding to the bill"', 'Test only']))

P.append(page('C11 · Three words', 'About 13 seconds · voice-over (new take) · low priority',
 'A quick game: describe your workday in three words. Drumee answers with its own three.',
 'Describe your workday in three words.',
 [('0–3 s', 'Big headline on a light background', 'Describe your workday in three words.'),
  ('3–4 s', 'The question shakes, scattered', "Where's that file?"),
  ('4–6 s', 'Three words hit on the beat', 'Files, chat, tasks.', 'Files · Chat · Tasks'),
  ('6–8 s', 'Three words + the share card', 'Share, expire, track.', 'Share · Expire · Track'),
  ('8–9 s', 'Price card', 'One team price.', 'US$29/month for up to 10 people'),
  ('9–13 s', 'Logo and button on one line', 'Drumee in three words. Start for one dollar.', 'Start for US$1')],
 ['"Lock" replaced by "Track" (no password claim)', 'Low priority']))

open('scripts.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(P)}</body></html>')
print('ok')
