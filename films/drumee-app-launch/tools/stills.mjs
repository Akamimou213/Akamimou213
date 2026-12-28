// node tools/stills.mjs OUTDIR COMP SCALE t1 t2 ...   (seconds). Bundles once, then draws the frames in parallel.
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path';
const [out, id, scale, ...ts] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = process.env.SERVE ?? await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const exe = process.env.CHROME || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : null);
const o = {browserExecutable: exe, chromeMode: process.env.MODE || 'chrome-for-testing', chromiumOptions: {gl: process.env.GL === 'none' ? null : process.env.GL || 'swangle'}, logLevel: 'error'};
const b = await openBrowser('chrome', o);
const list = ts.length ? ts : ['0'];
let n = 0; const work = async () => { while (n < list.length) { const t = list[n++]; const p = id === 'Film' || id === 'Vertical' ? {times: [Number(t)]} : {}; const c = await selectComposition({...o, serveUrl, id: id === 'Film' ? 'Sub' : id === 'Vertical' ? 'SubV' : id, inputProps: p, puppeteerInstance: b}); await renderStill({...o, serveUrl, composition: c, inputProps: p, scale: Number(scale), frame: 0, output: path.join(out, `${Number(t).toFixed(2).padStart(5, '0')}.png`), puppeteerInstance: b, onBrowserLog: (l) => l.type === 'error' && console.log(t, l.text)}); } };
await Promise.all([work(), work(), work(), work()]);
await b.close({silent: true}); console.log('ok', list.length);
process.exit(0);
