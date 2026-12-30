// Reads the site's public data files in a headless browser and saves build/source.json.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const out = path.join(__dirname, '../build'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('https://aiskilltree.xyz/', { timeout: 45000 });
  const load = src => p.evaluate(src => new Promise((ok, no) => {
    const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => no(Error('Failed: ' + src)); document.head.append(e);
  }).then(() => {}), src);
  await load('./src/details.min.js?v=2');
  for (const id of await p.evaluate(() => AST.DATA.disciplines.map(d => d.id))) { await load('./src/materials/' + id + '.js'); await p.waitForTimeout(400); }
  const json = await p.evaluate(() => JSON.stringify(AST.DATA));
  await b.close();
  const skills = JSON.parse(json).disciplines.flatMap(d => d.skills), bad = skills.filter(s => (s.resources || []).length !== s.resourceCount);
  if (bad.length) throw Error('Count mismatch: ' + bad.map(s => s.id));
  fs.writeFileSync(path.join(out, 'source.json'), json);
  console.log(skills.length + ' skills, ' + skills.reduce((n, s) => n + s.resources.length, 0) + ' resources');
})().catch(e => { console.error(e.message); process.exit(1); });
