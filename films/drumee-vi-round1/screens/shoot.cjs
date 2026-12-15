// Renders each .screen in screens/vi.html to assets/screens-vi/<id>.png at 2x (3200 x 1800).
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'vi.html')); await p.evaluate(() => document.fonts.ready);
  const out = path.join(__dirname, '../assets/screens-vi'); fs.mkdirSync(out, { recursive: true });
  for (const id of await p.$$eval('.screen', els => els.map(e => e.id))) {
    await p.evaluate(id => { document.querySelectorAll('.screen').forEach(e => e.style.display = e.id === id ? 'flex' : 'none'); }, id);
    await p.screenshot({ path: path.join(out, id + '.png'), clip: { x: 0, y: 0, width: 1600, height: 900 } }); console.log(id);
  }
  await b.close();
})();
