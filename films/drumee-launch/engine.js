// The 3D set: phone, slabs, type, brand skies, light and lens. Grown from films/drumee-mobile-launch
// Drumee mobile launch: the phone is a building. three.js set, every UI surface is the app's own pixels. Pure draw(t).
const FPS = +(new URLSearchParams(location.search).get('fps') || 30);
const { clamp, lerp, inv, E, spring, track, hash, mixHex } = Motion, T3 = THREE;
const Q = new URLSearchParams(location.search), [W, H] = (Q.get('size') || '1080x1920').split('x').map(Number), V = H > W, SS = +(Q.get('ss') || 1);
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
const R = new T3.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W * SS, H * SS, false);
R.toneMapping = T3.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFShadowMap;
const S = new T3.Scene(), cam = new T3.PerspectiveCamera(30, W / H, .05, 400);
const sp = (t, t0, k = 170, d = 20) => spring(t - t0, k, d), eio = (t, a, b) => E.inOutCubic(inv(a, b, t)), v3 = (x, y, z) => new T3.Vector3(x, y, z);
const PW = 4.77, PH = 10.02, PT = .46;                       // phone in set units

// ---------- textures
const TX = {}, IM = {}; const loadI = n => new Promise((r, j) => { const i = new Image(); i.onload = () => { IM[n] = i; r(); }; i.onerror = () => j(new Error('missing ' + n)); i.src = `assets/app/${n}.png`; });
const texOf = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; return t; };
function roundedShape(w, h, r, n = 20) { const P = [], c = [[w / 2 - r, -h / 2 + r, -.5], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, .5], [-w / 2 + r, -h / 2 + r, 1]]; for (const [x, y, a] of c) for (let k = 0; k <= n; k++) { const q = Math.PI * (a + .5 * k / n); P.push(new T3.Vector2(x + Math.cos(q) * r, y + Math.sin(q) * r)); } return new T3.Shape(P); }   // no doubled points: they tear the bevel
function uvBox(geo, w, h) { const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); u.needsUpdate = true; return geo; }
// a UI slab: real pixels on the face, soft-touch plastic on the edge
function slab(tex, w, h, d, r, { side = '#e9e7f4', glow = .0, rough = .42 } = {}) {
  const bev = Math.min(d * .3, .05), G = new T3.ExtrudeGeometry(roundedShape(w - bev * 2, h - bev * 2, Math.max(.01, r - bev)), { depth: Math.max(.001, d - bev * 2), bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: 12 }); G.translate(0, 0, -d + bev);
  const body = new T3.Mesh(G, new T3.MeshStandardMaterial({ color: side, roughness: .5 })); body.castShadow = body.receiveShadow = true;
  const f = new T3.Mesh(uvBox(new T3.ShapeGeometry(roundedShape(w - .015, h - .015, r), 16), w, h), new T3.MeshStandardMaterial({ map: tex, color: '#262626', roughness: rough, emissive: '#fff', emissiveMap: tex, emissiveIntensity: .94, toneMapped: false })); f.position.z = .006; f.receiveShadow = true;
  const o = new T3.Group(); o.add(body, f); o.face = f; o.body = body; o.w = w; o.h = h; return o;
}
// ---------- phone
function makePhone(tex, glow = .55) {
  const o = new T3.Group(), rr = .78, G = new T3.ExtrudeGeometry(roundedShape(PW - .12, PH - .12, rr - .06), { depth: PT - .12, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 6, curveSegments: 24 }); G.translate(0, 0, -PT / 2 + .06);
  const fr = new T3.Mesh(G, new T3.MeshStandardMaterial({ color: '#c9c7d8', metalness: .82, roughness: .30, envMapIntensity: 2.2, emissive: '#5a5785', emissiveIntensity: .28 })); fr.castShadow = fr.receiveShadow = true; o.add(fr);
  const bz = new T3.Mesh(new T3.ShapeGeometry(roundedShape(PW - .09, PH - .09, rr - .045), 24), new T3.MeshPhysicalMaterial({ color: '#050507', roughness: .12, clearcoat: 1 })); bz.position.z = PT / 2 + .003; o.add(bz);
  const sw = PW - .27, sh = PH - .27, sc = new T3.Mesh(uvBox(new T3.ShapeGeometry(roundedShape(sw, sh, rr - .13), 24), sw, sh), new T3.MeshPhysicalMaterial({ color: '#222', map: tex, emissive: '#fff', emissiveMap: tex, emissiveIntensity: glow, roughness: .3, clearcoat: .5, clearcoatRoughness: .08, envMapIntensity: .3 })); sc.position.z = PT / 2 + .008; o.add(sc); o.screen = sc; o.sw = sw; o.sh = sh;
  for (const [x, y, h] of [[-1, 2.6, .42], [-1, 1.75, .8], [-1, .75, .8], [1, 1.6, 1.2]]) { const b = new T3.Mesh(new T3.RoundedBoxGeometry(.07, h, .16, 3, .03), fr.material); b.position.set(x * (PW / 2 + .01), y, 0); b.castShadow = true; o.add(b); }
  const back = new T3.Mesh(new T3.ShapeGeometry(roundedShape(PW - .12, PH - .12, rr - .06), 24), new T3.MeshPhysicalMaterial({ color: '#433CC5', roughness: .35, clearcoat: .6 })); back.rotation.y = Math.PI; back.position.z = -PT / 2 - .003; o.add(back);
  return o;
}
// place something where it sits on the real screen. box in store-image pixels (screen 954 x 2069 at 243, 428)
const onScreen = (ph, x0, y0, x1, y1) => ({ x: ((x0 + x1) / 2 - 243) / 954 * ph.sw - ph.sw / 2, y: ph.sh / 2 - ((y0 + y1) / 2 - 428) / 2069 * ph.sh, w: (x1 - x0) / 954 * ph.sw, h: (y1 - y0) / 2069 * ph.sh });
// ---------- type: Geist, one word in the brand violet (wrap it in *stars*)
function word(s, { col = '#ffffff', hi = '#8F88FF', wt = 600, ls = -.045, lh = 1.04 } = {}) {
  const px = 260, c = document.createElement('canvas'), q = c.getContext('2d'), setF = () => { q.font = `${wt} ${px}px Geist`; q.letterSpacing = `${ls * px}px`; q.textBaseline = 'alphabetic'; }; setF();
  const L = s.split('\n').map(l => l.split(/(\*[^*]+\*)/).filter(Boolean).map(p => p[0] === '*' ? [p.slice(1, -1), hi] : [p, col])), wd = l => l.reduce((a, [p]) => a + q.measureText(p).width, 0), w = Math.max(...L.map(wd)) + 40; c.width = Math.ceil(w); c.height = Math.ceil(px * (lh * L.length + .32)); setF();
  L.forEach((l, i) => { let x = (c.width - wd(l)) / 2; l.forEach(([p, f]) => { q.fillStyle = f; q.fillText(p, x, px * (lh * i + .92)); x += q.measureText(p).width; }); });
  const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; const m = new T3.Mesh(new T3.PlaneGeometry(c.width / px, c.height / px), new T3.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false })); m.ww = c.width / px; m.hh = c.height / px; return m;
}
// ---------- the Drumee worlds: ink, indigo, violet, lavender, white. A fine grid runs through sky and floor, as in the brand backgrounds
const U0 = () => ({ value: new T3.Color() }), skyU = { top: U0(), mid: U0(), hor: U0(), g1: U0(), p1: { value: v3(1, .5, -1) }, k1: { value: 1 }, line: { value: 0 }, res: { value: new T3.Vector2(W * SS, H * SS) } };
const sky = new T3.Mesh(new T3.SphereGeometry(180, 48, 32), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 top,mid,hor,g1,p1;uniform float k1,line;uniform vec2 res;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 v=normalize(d);float h=clamp(v.y,0.,1.);vec3 c=mix(hor,mid,smoothstep(0.,.3,h));c=mix(c,top,smoothstep(.2,.9,h));float s=max(dot(v,normalize(p1)),0.);c=mix(c,g1,clamp(k1*pow(s,5.),0.,1.));
float cell=min(res.x,res.y)/6.;vec2 q=abs(fract(gl_FragCoord.xy/cell)-.5)*cell;float l=1.-smoothstep(0.,1.6,min(cell*.5-q.x,cell*.5-q.y));c+=line*l;c+=(n(gl_FragCoord.xy)-.5)/220.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` }));
S.add(sky); const sun = new T3.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 9; S.add(sun, sun.target); const hemi = new T3.HemisphereLight('#fff', '#888', 1); S.add(hemi); S.fog = new T3.Fog('#fff', 24, 82);
const PAL = {
  // one clear studio. no horizon, no lines. 'tint' is the same room with a breath of lavender. 'refl' is only what the glass and metal reflect
  clear: { top: '#ffffff', mid: '#fdfdff', hor: '#faf9ff', g1: '#ffffff', k1: 0, line: 0, sun: '#ffffff', si: 2.2, sky: '#ffffff', gr: '#dcd9ff', hi: 1.6, floor: '#2a2480', grid: '#ffffff', ga: 0, env: .75, fo: .055 },
  tint: { top: '#fbfaff', mid: '#f5f4ff', hor: '#efedff', g1: '#ffffff', k1: 0, line: 0, sun: '#ffffff', si: 2.2, sky: '#ffffff', gr: '#cfcbff', hi: 1.6, floor: '#2a2480', grid: '#ffffff', ga: 0, env: .75, fo: .065 },
  refl: { top: '#ffffff', mid: '#d9d7ff', hor: '#7d76d8', g1: '#ffffff', k1: .5, line: 0, sun: '#ffffff', si: 2.5, sky: '#ffffff', gr: '#8f88ff', hi: 1.5, floor: '#5950FF', grid: '#ffffff', ga: 0, env: .7, fo: 1 },
};
const floor = new T3.Mesh(new T3.CircleGeometry(170, 64), new T3.ShadowMaterial({ transparent: true, depthWrite: false, fog: false })); floor.visible = false; floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
const gridM = new T3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: U0(), a: { value: .3 }, o: { value: new T3.Vector2() } }, vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying vec3 w;uniform vec3 c;uniform float a;uniform vec2 o;void main(){vec2 p=(w.xz)/3.2;vec2 f=fwidth(p);vec2 q=abs(fract(p-.5)-.5)/f;float l=1.-min(min(q.x,q.y)/1.3,1.);float d=length(w.xz);gl_FragColor=vec4(c,l*a*(1.-smoothstep(14.,46.,d)));\n#include <colorspace_fragment>\n}' });
const grid = new T3.Mesh(new T3.CircleGeometry(60, 48), gridM); grid.rotation.x = -Math.PI / 2; grid.position.y = .012; { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'), G = q.createRadialGradient(128, 128, 0, 128, 128, 128); G.addColorStop(0, 'rgba(42,36,128,.42)'); G.addColorStop(.35, 'rgba(42,36,128,.17)'); G.addColorStop(1, 'rgba(42,36,128,0)'); q.fillStyle = G; q.fillRect(0, 0, 256, 256); const m = new T3.Mesh(new T3.PlaneGeometry(9.4, 3.6), new T3.MeshBasicMaterial({ map: new T3.CanvasTexture(c), transparent: true, depthWrite: false, fog: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, .01, .1); S.add(m); }
grid.visible = false; S.add(grid);
function light(p, dir, tgt = v3(0, 0, 0), ext = 14, glow = v3(.8, .45, -1)) { const a = typeof p === 'string' ? PAL[p] : p; for (const k of ['top', 'mid', 'hor', 'g1']) skyU[k].value.set(a[k]); skyU.p1.value.copy(glow); skyU.k1.value = a.k1; skyU.line.value = a.line; sun.color.set(a.sun); sun.intensity = a.si; sun.position.copy(tgt).addScaledVector(dir.clone().normalize(), 60); sun.target.position.copy(tgt); sun.target.updateMatrixWorld(); const c = sun.shadow.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.near = 1; c.far = 140; c.updateProjectionMatrix(); hemi.color.set(a.sky); hemi.groundColor.set(a.gr); hemi.intensity = a.hi; S.fog.color.set(a.hor); floor.material.color.set(a.floor); floor.material.opacity = a.fo; gridM.uniforms.c.value.set(a.grid); gridM.uniforms.a.value = a.ga; S.environment = ENV.refl; S.environmentIntensity = a.env; }
const ENV = {}; function bakeEnv() { const pm = new T3.PMREMGenerator(R), s2 = new T3.Scene(), dome = sky.clone(); s2.add(dome); const sb = new T3.Mesh(new T3.PlaneGeometry(60, 26), new T3.MeshBasicMaterial({ color: '#ffffff' })); sb.position.set(-60, 55, 60); sb.lookAt(0, 0, 0); s2.add(sb); for (const p in PAL) { const a = PAL[p]; for (const k of ['top', 'mid', 'hor', 'g1']) skyU[k].value.set(a[k]); skyU.k1.value = a.k1; skyU.line.value = 0; ENV[p] = pm.fromScene(s2, .02).texture; } }
const look = (x, y, z, tx, ty, tz, fov = 30, roll = 0) => { cam.position.set(x, y, z); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.fov = V ? fov : fov * .72; cam.lookAt(tx, ty, tz); cam.updateProjectionMatrix(); };
const SETS = {}; const set = (n, fn) => { const o = new T3.Group(); o.visible = false; S.add(o); SETS[n] = o; fn(o); return o; };
// a dark polished floor: the same objects again, upside down under a see-through floor
function mirror(o, list) { const m = new T3.Group(); m.scale.y = -1; o.add(m); return list.map(src => { const c = src.clone(); c.traverse(n => { n.castShadow = n.receiveShadow = false; }); m.add(c); return () => { c.position.copy(src.position); c.rotation.copy(src.rotation); c.scale.copy(src.scale); c.visible = src.visible; }; }); }

const A = {}, MARKD = 'M13.8633 0C18.4888 0 21.014 2.05739 24.458 5.33105C24.458 5.33105 25.7258 6.48589 27.8027 5.70996C32.5213 4.32415 39.9138 2.19138 44.8301 2.7998C50.935 3.55539 52.4044 6.61606 53.458 8.44434C54.388 10.1023 55.495 12.434 55.9043 16.499C58.9614 18.9485 60.9998 22.8579 61 26.9658C61 32.421 58.1729 36.9157 53.502 38.9053C52.4539 45.1003 46.6739 50 40.2598 50C37.2483 49.9999 34.4489 48.8621 32.2471 47.1182C30.0451 48.8621 27.3007 50 24.2891 50C18.8357 50 14.5128 46.471 12.5928 41.6426C5.74724 41.1491 0 35.4875 0 28.4268C0 24.5799 1.07267 21.8533 3.63965 19.4141C3.26953 16.6819 3.20157 10.9754 3.76758 8.83301C4.48649 3.83702 8.73243 0 13.8633 0Z';
function pin(m, nx, ny, d, wf, { dy = 0, a = 1 } = {}) { cam.updateMatrixWorld(); const h = 2 * d * Math.tan(cam.fov * Math.PI / 360), w = h * cam.aspect, p = v3(nx * w / 2, ny * h / 2 + dy * h, -d); m.position.copy(p.applyMatrix4(cam.matrixWorld)); m.quaternion.copy(cam.quaternion); m.scale.setScalar(wf * w / m.ww); m.material.opacity = a; m.visible = a > .01; }
const CA = document.createElement('canvas'); CA.width = W; CA.height = H; const shoot = () => { sky.position.copy(cam.position); R.render(S, cam); CA.getContext('2d').drawImage(R.domElement, 0, 0, W, H); };
// lens: bloom, a soft edge, a little grain
const BL = document.createElement('canvas'); BL.width = W >> 2; BL.height = H >> 2; const bg = BL.getContext('2d'); const GR = document.createElement('canvas'); GR.width = GR.height = 256; { const q = GR.getContext('2d'), d = q.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 128 + (hash(i, 77) - .5) * 120; d.data.set([v, v, v, 255], i * 4); } q.putImageData(d, 0, 0); }
function finish(t, { bloom }) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(CA, 0, 0);
  bg.globalCompositeOperation = 'source-over'; bg.filter = 'blur(16px)'; bg.drawImage(CA, 0, 0, BL.width, BL.height); bg.filter = 'none'; bg.globalCompositeOperation = 'multiply'; bg.drawImage(BL, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = bloom; g.drawImage(BL, 0, 0, W, H);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; const G = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .55, W / 2, H / 2, Math.hypot(W, H) * .58); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(1, 'rgba(249,248,255,1)'); g.fillStyle = G; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .04; const f = Math.round(t * 30), ox = hash(f, 1) * 256 | 0, oy = hash(f, 2) * 256 | 0; for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) g.drawImage(GR, x, y); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}
// the real Drumee mark: indigo body, thick white outline, white eyes
function mascot(size) {
  const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', MARKD); const L = pe.getTotalLength(), k = size / 61, P = []; for (let i = 0; i < 200; i++) { const q = pe.getPointAtLength(L * i / 200); P.push(new T3.Vector2((q.x - 30.5) * k, (25 - q.y) * k)); }
  const ext = (d, bt, bs, off) => { const G = new T3.ExtrudeGeometry(new T3.Shape(P), { depth: d, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: off, bevelSegments: 12 }); G.translate(0, 0, -d / 2); return G; }, o = new T3.Group();
  const w = new T3.Mesh(ext(size * .1, size * .07, size * .045, size * .035), new T3.MeshPhysicalMaterial({ color: '#ffffff', roughness: .28, clearcoat: 1, clearcoatRoughness: .1, emissive: '#ffffff', emissiveIntensity: .62 })), b = new T3.Mesh(ext(size * .2, size * .07, size * .05, -size * .06), new T3.MeshPhysicalMaterial({ color: '#4a42e0', roughness: .2, clearcoat: 1, clearcoatRoughness: .08, emissive: '#433CC5', emissiveIntensity: .35 })); w.castShadow = b.castShadow = true; w.receiveShadow = b.receiveShadow = true; o.add(w, b);
  o.eyes = [32.18, 43.56].map(x => { const e = new T3.Mesh(new T3.CapsuleGeometry(4.0 * k, 7.0 * k, 8, 24), new T3.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); e.position.set((x - 30.5) * k * .93, (25 - 21.5) * k * .93, size * .165); e.scale.z = .3; o.add(e); return e; }); o.base = 25 * k + size * .08; return o;
}
