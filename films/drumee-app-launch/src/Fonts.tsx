import {continueRender, delayRender, staticFile} from 'remotion';
if (typeof document !== 'undefined') {
  const h = delayRender('font');
  const f = new FontFace('Geist', `url(${staticFile('fonts/geist.woff2')}) format('woff2')`, {weight: '100 900'});
  f.load().then((x) => { (document.fonts as unknown as {add: (f: FontFace) => void}).add(x); continueRender(h); });
}
export const FONT = 'Geist, sans-serif';
