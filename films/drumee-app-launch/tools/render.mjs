// node tools/render.mjs OUT.mp4 SCALE FPS [blur]
// Draws the film. With "blur", every fast moment is drawn many times inside half a frame's exposure and
// written to OUT.groups.json, so tools/finish.py can average them into real motion blur.
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path';
const [out, scale, fps, blur, from = '0', to = '55.4'] = process.argv.slice(2);
const COMP = process.env.COMP ?? 'Sub';            // Sub = wide film, SubV = vertical film
const HS = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const WIDE = [[0.62, 1.0, 8], [1.28, 1.52, 6], [1.92, 2.5, 8], [2.7, 3.0, 8], [3.14, 3.85, 10], [4.1, 4.75, 10], [4.92, 5.34, 12], [5.54, 6.1, 6], [6.2, 7.5, 6], [8.12, 8.36, 8], [8.36, 9.05, 16], [9.98, 10.5, 8], [11.86, 12.56, 14], [12.56, 13.1, 8], [13.6, 14.15, 10], [15.64, 16.6, 12], [16.6, 17.5, 10], [19.8, 21.0, 12], [21.4, 21.95, 6], [22.3, 23.45, 12], [23.7, 24.1, 6], [24.5, 25.2, 14], [25.34, 25.9, 8], [26.8, 27.5, 14], [27.8, 28.7, 14], [29.0, 29.35, 8], [29.58, 30.15, 12], [30.94, 31.8, 14], [32.4, 33.1, 12], [34.5, 35.75, 12], [36.8, 37.1, 6], [37.38, 37.8, 8], [38.32, 39.05, 10], [39.8, 40.6, 14], [40.7, 41.1, 6], [43.55, 44.3, 14], [44.5, 45.0, 8], [45.48, 46.1, 10], [46.7, 47.7, 10], [48.8, 49.75, 14], [50.5, 51.6, 10]];
// [from, to, passes] for the vertical film
const TALL = [[0.6, 0.95, 6], [1.2, 1.6, 6], [1.75, 2.5, 12], [2.95, 3.2, 8], [3.2, 4.95, 10], [5.05, 6.3, 10], [6.5, 6.75, 8], [6.88, 7.5, 8], [8.3, 9.0, 16], [9.8, 10.7, 10], [11.4, 12.85, 10], [13.4, 13.6, 6], [13.85, 14.3, 8], [15.6, 17.3, 12], [19.75, 21.0, 12], [21.15, 21.9, 10], [22.4, 23.45, 10], [23.7, 25.55, 12], [26.2, 27.05, 14], [27.4, 28.7, 10], [29.1, 30.05, 12], [30.36, 30.85, 8], [31.2, 31.95, 12], [33.0, 33.75, 10], [34.6, 35.75, 14], [36.4, 37.15, 8], [37.4, 37.6, 6], [38.1, 39.2, 8], [39.8, 40.7, 14], [40.85, 41.35, 8], [42.3, 43.15, 10], [43.9, 45.1, 12], [45.4, 46.4, 8], [46.7, 47.75, 10], [47.85, 48.25, 8], [48.95, 49.6, 10], [50.1, 50.7, 10], [50.9, 51.95, 10]];
const FAST = COMP === 'SubV' ? TALL : WIDE;
const F = Number(fps), times = [], groups = [];
for (let i = Math.round(Number(from) * F); i < Math.round(Number(to) * F); i++) {
  const t = i / F, w = blur === 'blur' && FAST.find(([a, b]) => t >= a && t < b), n = w ? Math.min(w[2], Number(process.env.PASSES ?? 99)) : 1;   // PASSES=5 for a quick draft
  for (let k = 0; k < n; k++) times.push(Number((t + (n > 1 ? ((k + 0.5) / n - 0.5) * 0.5 / F : 0)).toFixed(6)));
  groups.push(n);
}
fs.mkdirSync(path.dirname(out), {recursive: true}); fs.writeFileSync(out + '.groups.json', JSON.stringify({fps: F, groups}));
const serveUrl = process.env.SERVE ?? await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});   // SERVE: a folder made by tools/pack.mjs, shared by parallel runs
const o = {browserExecutable: HS, chromeMode: 'headless-shell', chromiumOptions: {gl: 'swangle'}, logLevel: 'error'};
const inputProps = {times}, composition = await selectComposition({...o, serveUrl, id: COMP, inputProps});
const t0 = Date.now(); let last = 0;
await renderMedia({...o, serveUrl, composition, inputProps, codec: 'h264', pixelFormat: 'yuv444p', colorSpace: 'bt709', crf: blur === 'blur' ? 6 : 16, x264Preset: 'veryfast', imageFormat: 'jpeg', jpegQuality: 100, scale: Number(scale), concurrency: Number(process.env.C ?? 4), muted: true, outputLocation: out,
  onProgress: ({renderedFrames}) => { if (renderedFrames - last >= 400) { last = renderedFrames; console.log(`${renderedFrames}/${times.length} ${((Date.now() - t0) / 1000).toFixed(0)}s`); } }});
console.log('done', times.length, ((Date.now() - t0) / 1000).toFixed(0) + 's'); process.exit(0);
