// Opens every view at several sizes, checks every skill, search, filters and saved progress.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), types = { '.css': 'text/css', '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0].replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] || 'text/plain' }); r.end(b); }); });
let failed = 0; const check = (name, ok) => { console.log((ok ? 'ok    ' : 'FAIL  ') + name); if (!ok) failed++; };
srv.listen(0, async () => {
  const U = 'http://localhost:' + srv.address().port + '/', b = await chromium.launch(), errors = [];
  const open = async (w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => errors.push(e.message)); await p.goto(U); await p.waitForTimeout(900); return p; };
  try {
    const tree = JSON.parse(fs.readFileSync(path.join(root, 'data/tree.json')));
    await Promise.all([[1440, 900], [1024, 600], [760, 820], [390, 844]].map(async ([w, h]) => {
      const p = await open(w, h);
      for (const v of ['vibecoding', 'vc-101', 'tools', 'map']) { await p.evaluate(v => { location.hash = v; }, v); await p.waitForTimeout(400); }
      check(`${w}x${h} no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }));
    const p = await open(1280, 720), empty = [];
    for (const s of tree.disciplines.flatMap(d => d.skills)) {
      await p.evaluate(h => { location.hash = h; }, s.id);
      await p.waitForSelector(s.n ? '.res' : '[data-look]', { timeout: 4000 }).catch(() => empty.push(s.id));
    }
    check('every skill lists its materials ' + empty, !empty.length);
    await p.evaluate(() => { location.hash = 'vc-101'; }); await p.waitForTimeout(500);
    await p.fill('#filter', 'react'); check('filter narrows the list', await p.locator('.res').count() < 40);
    await p.click('[data-mark]'); await p.reload(); await p.waitForTimeout(900);
    check('progress survives a reload', (await p.innerText('[data-mark]')).startsWith('Learned'));
    await p.click('#find'); await p.fill('#q', 'mcp'); await p.waitForFunction(() => /resources/.test(note.textContent) && !/loading/i.test(note.textContent), null, { timeout: 15000 });
    check('search finds resources', await p.locator('#hits a').count() > 0);
    check('no script errors ' + errors, !errors.length);
  } catch (e) { check(e.message, false); }
  await b.close(); srv.close(); process.exitCode = failed ? 1 : 0;
});
