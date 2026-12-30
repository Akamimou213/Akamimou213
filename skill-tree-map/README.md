# Skill tree map

Interactive wheel of AI skills: 17 disciplines, 76 skills, 33,480 learning resources and 87 tools. Unofficial recreation of [aiskilltree.xyz](https://aiskilltree.xyz/) by @unicodef1wn, with its own code. Plain HTML, CSS and JavaScript, no build step. Independent of the portfolio site in the repository root.

## Run

The collection is the original creator's work and this repository is public, so `data/` and `icons.png` are not committed. Build them first:

```sh
cd skill-tree-map
npm install && npx playwright install chromium   # skip the second part if Chromium is already set up
pip install pillow
npm run data     # fetches the data, then writes data/*.json and icons.png
npm run serve    # http://localhost:8080
npm test
```

## Files

| What | File |
|---|---|
| Page shell | `index.html` |
| Styles and breakpoints | `style.css` |
| Everything interactive | `app.js` |
| Data fetch, data build, browser test | `tools/` |

## How `app.js` works

- `st` holds the view (lens, discipline, skill, filters). Change it only through `go()`, which redraws the panel and updates the URL hash.
- `cam` holds animated values. `frame()` eases them toward targets and stops drawing when nothing moves; anything that changes the picture without user input must extend `busy`.
- `measure()` decides wheel position and size per window size. Below 700px tall the wheel sits beside the title; at 640px wide or less the panel is a bottom sheet.
- `hits` is rebuilt on each draw and drives hover and clicks.
- `data/<discipline>.json` rows: `[skillIndex, title, type, level 1-4, topPick, author, url]`, loaded when a skill is opened.
- Ticks are stored in `localStorage` under `skillmap.done` as skill ids and resource URLs. Keep that key and those ids.

## Known limits

- `ag-401` (AI Agency & Freelancing) and `ad-301` (AI E-commerce & Shopify Automation) have no resources on the original site.
- Links are not all checked. In a sample of 100 YouTube links, 2 were gone and 4 restricted.
- Progress stays in one browser.

## Ideas for next steps

1. Learning paths: pick a goal, get 10 to 15 ordered steps.
2. Progress sync between devices.
3. Resources for the two empty skills.

Do not commit `data/` or `icons.png` here without the creator's permission.
