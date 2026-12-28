// Drumee mobile launch: the phone is a building. three.js set, every UI surface is the app's own pixels. Pure draw(t).
const FPS = +(new URLSearchParams(location.search).get('fps') || 30);
const { clamp, lerp, inv, E, spring, track, hash, mixHex } = Motion, T3 = THREE;
const Q = new URLSearchParams(location.search), [W, H] = (Q.get('size') || '1080x1920').split('x').map(Number), V = H > W, SS = +(Q.get('ss') || 1);
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
const R = new T3.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W * SS, H * SS, false);
R.toneMapping = T3.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap;
const S = new T3.Scene(), cam = new T3.PerspectiveCamera(30, W / H, .05, 400);
const sp = (t, t0, k = 170, d = 20) => spring(t - t0, k, d), eio = (t, a, b) => E.inOutCubic(inv(a, b, t)), v3 = (x, y, z) => new T3.Vector3(x, y, z);
const PW = 4.77, PH = 10.02, PT = .46;                       // phone in set units

// ---------- textures
const TX = {}; const loadT = n => new Promise(r => new T3.TextureLoader().load(`assets/app/${n}.${n.startsWith("f-") ? "jpg" : "png"}`, t => { t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; TX[n] = t; r(); }));
function roundedShape(w, h, r) { const s = new T3.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; }
function uvBox(geo, w, h) { const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); u.needsUpdate = true; return geo; }
// a UI slab: real pixels on the face, soft-touch plastic on the edge
function slab(tex, w, h, d, r, { side = '#e9e7f4', glow = .0, rough = .42 } = {}) {
  const bev = Math.min(d * .3, .05), G = new T3.ExtrudeGeometry(roundedShape(w - bev * 2, h - bev * 2, Math.max(.01, r - bev)), { depth: Math.max(.001, d - bev * 2), bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: 12 }); G.translate(0, 0, -d + bev);
  const body = new T3.Mesh(G, new T3.MeshStandardMaterial({ color: side, roughness: .5 })); body.castShadow = body.receiveShadow = true;
  const f = new T3.Mesh(uvBox(new T3.ShapeGeometry(roundedShape(w - .015, h - .015, r), 16), w, h), new T3.MeshStandardMaterial({ map: tex, roughness: rough, emissive: '#fff', emissiveMap: tex, emissiveIntensity: glow })); f.position.z = .006; f.receiveShadow = true;
  const o = new T3.Group(); o.add(body, f); o.face = f; o.body = body; o.w = w; o.h = h; return o;
}
// ---------- phone
function makePhone(tex, glow = .55) {
  const o = new T3.Group(), rr = .78, G = new T3.ExtrudeGeometry(roundedShape(PW - .12, PH - .12, rr - .06), { depth: PT - .12, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 6, curveSegments: 24 }); G.translate(0, 0, -PT / 2 + .06);
  const fr = new T3.Mesh(G, new T3.MeshStandardMaterial({ color: '#a6a2c4', metalness: 1, roughness: .24 })); fr.castShadow = fr.receiveShadow = true; o.add(fr);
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
S.add(sky); const sun = new T3.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 6; S.add(sun, sun.target); const hemi = new T3.HemisphereLight('#fff', '#888', 1); S.add(hemi); S.fog = new T3.Fog('#fff', 24, 82);
const PAL = {
  ink: { top: '#0B0A21', mid: '#13103a', hor: '#2a2480', g1: '#5950FF', k1: .85, line: .022, sun: '#cfcaff', si: 2.6, sky: '#7d76ff', gr: '#1a1650', hi: 1.0, floor: '#120f33', grid: '#8F88FF', ga: .3, env: .8, fo: .8 },
  lav: { top: '#ffffff', mid: '#d9d7ff', hor: '#a5a0ff', g1: '#ffffff', k1: .5, line: .03, sun: '#ffffff', si: 2.5, sky: '#ffffff', gr: '#8f88ff', hi: 1.5, floor: '#5950FF', grid: '#ffffff', ga: .22, env: .7, fo: 1 },
  white: { top: '#ffffff', mid: '#f6f5ff', hor: '#e2e0ff', g1: '#cfccff', k1: .55, line: -.02, sun: '#ffffff', si: 2.1, sky: '#ffffff', gr: '#c9c5ff', hi: 1.6, floor: '#e4e2ff', grid: '#433CC5', ga: .14, env: .6, fo: 1 },
  indigo: { top: '#433CC5', mid: '#5950FF', hor: '#7b74ff', g1: '#a9a4ff', k1: .6, line: .035, sun: '#ffffff', si: 2.9, sky: '#d7d5ff', gr: '#433CC5', hi: 1.3, floor: '#5950FF', grid: '#ffffff', ga: .2, env: .7, fo: 1 },
  night: { top: '#07061a', mid: '#0f0d2e', hor: '#28228a', g1: '#433CC5', k1: .7, line: .016, sun: '#a9a3ff', si: 1.2, sky: '#4d46d6', gr: '#0f0c30', hi: .8, floor: '#0d0b27', grid: '#8F88FF', ga: .26, env: .5, fo: .8 },
};
const floor = new T3.Mesh(new T3.CircleGeometry(170, 64), new T3.MeshStandardMaterial({ roughness: .5, transparent: true })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
const gridM = new T3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: U0(), a: { value: .3 }, o: { value: new T3.Vector2() } }, vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying vec3 w;uniform vec3 c;uniform float a;uniform vec2 o;void main(){vec2 p=(w.xz)/3.2;vec2 f=fwidth(p);vec2 q=abs(fract(p-.5)-.5)/f;float l=1.-min(min(q.x,q.y)/1.3,1.);float d=length(w.xz);gl_FragColor=vec4(c,l*a*(1.-smoothstep(14.,46.,d)));\n#include <colorspace_fragment>\n}' });
const grid = new T3.Mesh(new T3.CircleGeometry(60, 48), gridM); grid.rotation.x = -Math.PI / 2; grid.position.y = .012; S.add(grid);
function light(p, dir, tgt = v3(0, 0, 0), ext = 14, glow = v3(.8, .45, -1)) { const a = PAL[p]; for (const k of ['top', 'mid', 'hor', 'g1']) skyU[k].value.set(a[k]); skyU.p1.value.copy(glow); skyU.k1.value = a.k1; skyU.line.value = a.line; sun.color.set(a.sun); sun.intensity = a.si; sun.position.copy(tgt).addScaledVector(dir.clone().normalize(), 60); sun.target.position.copy(tgt); sun.target.updateMatrixWorld(); const c = sun.shadow.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.near = 1; c.far = 140; c.updateProjectionMatrix(); hemi.color.set(a.sky); hemi.groundColor.set(a.gr); hemi.intensity = a.hi; S.fog.color.set(a.hor); floor.material.color.set(a.floor); floor.material.opacity = a.fo; gridM.uniforms.c.value.set(a.grid); gridM.uniforms.a.value = a.ga; S.environment = ENV[p]; S.environmentIntensity = a.env; }
const ENV = {}; function bakeEnv() { const pm = new T3.PMREMGenerator(R), s2 = new T3.Scene(), dome = sky.clone(); s2.add(dome); const sb = new T3.Mesh(new T3.PlaneGeometry(60, 26), new T3.MeshBasicMaterial({ color: '#ffffff' })); sb.position.set(-60, 55, 60); sb.lookAt(0, 0, 0); s2.add(sb); for (const p in PAL) { const a = PAL[p]; for (const k of ['top', 'mid', 'hor', 'g1']) skyU[k].value.set(a[k]); skyU.k1.value = a.k1; skyU.line.value = 0; ENV[p] = pm.fromScene(s2, .02).texture; } }
const look = (x, y, z, tx, ty, tz, fov = 30, roll = 0) => { cam.position.set(x, y, z); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.fov = V ? fov : fov * .72; cam.lookAt(tx, ty, tz); cam.updateProjectionMatrix(); };
const SETS = {}; const set = (n, fn) => { const o = new T3.Group(); o.visible = false; S.add(o); SETS[n] = o; fn(o); return o; };
// a dark polished floor: the same objects again, upside down under a see-through floor
function mirror(o, list) { const m = new T3.Group(); m.scale.y = -1; o.add(m); return list.map(src => { const c = src.clone(); c.traverse(n => { n.castShadow = n.receiveShadow = false; }); m.add(c); return () => { c.position.copy(src.position); c.rotation.copy(src.rotation); c.scale.copy(src.scale); c.visible = src.visible; }; }); }

// ================================================================ sets
const pick = (a, b) => V ? a : b, NAMES = ['f-home', 'f-files', 'f-chat', 'f-home-d', 'f-files-d', 'f-chat-d'], INK = '#0F1011', VI = '#5950FF';
const A = {}, MARKD = 'M13.8633 0C18.4888 0 21.014 2.05739 24.458 5.33105C24.458 5.33105 25.7258 6.48589 27.8027 5.70996C32.5213 4.32415 39.9138 2.19138 44.8301 2.7998C50.935 3.55539 52.4044 6.61606 53.458 8.44434C54.388 10.1023 55.495 12.434 55.9043 16.499C58.9614 18.9485 60.9998 22.8579 61 26.9658C61 32.421 58.1729 36.9157 53.502 38.9053C52.4539 45.1003 46.6739 50 40.2598 50C37.2483 49.9999 34.4489 48.8621 32.2471 47.1182C30.0451 48.8621 27.3007 50 24.2891 50C18.8357 50 14.5128 46.471 12.5928 41.6426C5.74724 41.1491 0 35.4875 0 28.4268C0 24.5799 1.07267 21.8533 3.63965 19.4141C3.26953 16.6819 3.20157 10.9754 3.76758 8.83301C4.48649 3.83702 8.73243 0 13.8633 0Z';
function pin(m, nx, ny, d, wf, { dy = 0, a = 1 } = {}) { cam.updateMatrixWorld(); const h = 2 * d * Math.tan(cam.fov * Math.PI / 360), w = h * cam.aspect, p = v3(nx * w / 2, ny * h / 2 + dy * h, -d); m.position.copy(p.applyMatrix4(cam.matrixWorld)); m.quaternion.copy(cam.quaternion); m.scale.setScalar(wf * w / m.ww); m.material.opacity = a; m.visible = a > .01; }
const say = (m, t, t0, t1, nx, ny, d, wf, o = {}) => { if (t < t0 || t > t1 + .2) { m.visible = false; return; } const p = sp(t, t0, 240, 24), q = eio(t, t1, t1 + .2); pin(m, nx, ny, d, wf * (.94 + .06 * p), { ...o, dy: (1 - p) * -.05 + q * .04, a: clamp((t - t0) / .12) * (1 - q) }); };
// the real Drumee mark: indigo body, thick white outline, white eyes
function mascot(size) {
  const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', MARKD); const L = pe.getTotalLength(), k = size / 61, P = []; for (let i = 0; i < 200; i++) { const q = pe.getPointAtLength(L * i / 200); P.push(new T3.Vector2((q.x - 30.5) * k, (25 - q.y) * k)); }
  const ext = (d, bt, bs, off) => { const G = new T3.ExtrudeGeometry(new T3.Shape(P), { depth: d, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: off, bevelSegments: 12 }); G.translate(0, 0, -d / 2); return G; }, o = new T3.Group();
  const w = new T3.Mesh(ext(size * .1, size * .07, size * .045, size * .035), new T3.MeshPhysicalMaterial({ color: '#ffffff', roughness: .28, clearcoat: 1, clearcoatRoughness: .1, emissive: '#ffffff', emissiveIntensity: .42 })), b = new T3.Mesh(ext(size * .2, size * .07, size * .05, -size * .06), new T3.MeshPhysicalMaterial({ color: '#4a42e0', roughness: .2, clearcoat: 1, clearcoatRoughness: .08, emissive: '#433CC5', emissiveIntensity: .35 })); w.castShadow = b.castShadow = true; w.receiveShadow = b.receiveShadow = true; o.add(w, b);
  o.eyes = [32.18, 43.56].map(x => { const e = new T3.Mesh(new T3.CapsuleGeometry(4.0 * k, 7.0 * k, 8, 24), new T3.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); e.position.set((x - 30.5) * k * .93, (25 - 21.5) * k * .93, size * .165); e.scale.z = .3; o.add(e); return e; }); o.base = 25 * k + size * .08; return o;
}
const pose = (m, x, y, z, sq = 0, ry = 0, rz = 0) => { m.visible = true; m.position.set(x, y + m.base * (1 - sq) * m.k, z); m.scale.set((1 + sq * .6) * m.k, (1 - sq) * m.k, (1 + sq * .6) * m.k); m.rotation.set(0, ry, rz); }, wink = (m, t, t0) => { const k = Math.sin(Math.PI * inv(t0, t0 + .22, t)); m.eyes.forEach((e, i) => e.scale.y = i ? 1 - .88 * k : 1); };
function build() {
  set('tower', o => {
    const p = A.tower = makePhone(TX['f-home-d'], 1.0); p.position.y = PH / 2; o.add(p);
    const cer = new T3.MeshPhysicalMaterial({ color: '#f3f2ff', roughness: .25, clearcoat: .8 }), pr = [[0, 0], [2.0, 0], [2.35, .12], [2.62, .9], [2.72, 3], [2.75, 6.1], [2.68, 6.22], [2.58, 6.1], [2.5, 3], [2.38, 1], [2, .4], [0, .4]].map(a => new T3.Vector2(...a)), cup = new T3.Mesh(new T3.LatheGeometry(pr, 96), cer); cup.castShadow = cup.receiveShadow = true;
    const cof = new T3.Mesh(new T3.CircleGeometry(2.55, 64), new T3.MeshPhysicalMaterial({ color: '#1b0f1c', roughness: .08, clearcoat: 1 })); cof.rotation.x = -Math.PI / 2; cof.position.y = 5.3; const hd = new T3.Mesh(new T3.TorusGeometry(1.35, .3, 24, 60, Math.PI * 1.15), cer); hd.position.set(2.6, 3.3, 0); hd.rotation.z = -Math.PI * .57; hd.castShadow = true; const hg = new T3.Group(); hg.add(hd); hg.rotation.y = 2.5;
    // the mug carries the mark
    const mc = document.createElement('canvas'); mc.width = mc.height = 512; const q = mc.getContext('2d'); q.translate(256, 256); q.scale(6.2, 6.2); q.translate(-30.5, -25); const M2 = new Path2D(MARKD); q.fillStyle = '#433CC5'; q.fill(M2); q.fillStyle = '#fff'; [32.18, 43.56].forEach(x => { q.beginPath(); q.roundRect(x - 4.1, 13.8, 8.2, 15.4, 4.1); q.fill(); }); const mt = new T3.CanvasTexture(mc); mt.colorSpace = T3.SRGBColorSpace; mt.anisotropy = 8; const dec = new T3.Mesh(new T3.CylinderGeometry(2.752, 2.735, 3.0, 40, 1, true, -.56, 1.12), new T3.MeshStandardMaterial({ map: mt, transparent: true, roughness: .3 })); dec.position.y = 3.5; dec.rotation.y = .28;
    const c = A.cup = new T3.Group(); c.add(cup, cof, hg, dec); c.position.set(-6.0, 0, -3.4); o.add(c);
    const pen = A.pen = new T3.Group(), b1 = new T3.Mesh(new T3.CylinderGeometry(.3, .3, 9.4, 6), new T3.MeshPhysicalMaterial({ color: '#6a61ff', roughness: .3, clearcoat: .8 })), b2 = new T3.Mesh(new T3.CylinderGeometry(.3, .07, .85, 6), new T3.MeshStandardMaterial({ color: '#eeeaff', roughness: .8 })), b3 = new T3.Mesh(new T3.CylinderGeometry(.09, .01, .24, 6), new T3.MeshStandardMaterial({ color: '#17143d' })), b4 = new T3.Mesh(new T3.CylinderGeometry(.31, .31, .5, 24), new T3.MeshStandardMaterial({ color: '#c9c7dd', metalness: 1, roughness: .3 })), b5 = new T3.Mesh(new T3.CylinderGeometry(.29, .29, .55, 24), new T3.MeshStandardMaterial({ color: '#ffffff', roughness: .7 }));
    b2.position.y = -5.12; b3.position.y = -5.6; b4.position.y = 4.95; b5.position.y = 5.4; pen.add(b1, b2, b3, b4, b5); pen.children.forEach(m => m.castShadow = true); pen.rotation.set(Math.PI / 2, 0, -.95); pen.position.set(4.9, .3, 4.2); o.add(pen);
    A.w1a = word('This is'); A.w1b = word('an *office.*'); A.w2 = word('It fits in\nyour *pocket.*'); A.mas = mascot(3.3); A.mas.k = 1; A.we = word('Built to\nbe *yours.*'); A.wg = word('Get the Drumee app', { ls: -.03 }); A.ws = word('App Store  ·  Google Play', { wt: 450, ls: -.01, col: '#c9c6ff' }); o.add(A.w1a, A.w1b, A.w2, A.mas, A.we, A.wg, A.ws); A.mir1 = mirror(o, [p, c, pen, A.mas]);
  });
  set('floors', o => {
    const p = A.fp = makePhone(TX['f-home'], .86); p.position.y = PH / 2; o.add(p);
    A.rows = [['r-q4', 417, 3.4], ['r-mkt', 477, 2.5], ['r-dev', 537, 3.0], ['r-client', 637, 3.2], ['r-brand', 697, 3.2]].map(([n, y, d], i) => { const w = 398 / 430 * p.sw, h = 58 / 932 * p.sh, s = slab(TX[n], w, h, 1, .13, { side: i < 3 ? '#ffffff' : '#433CC5', glow: .62 }); s.hy = PH / 2 + (.5 - y / 932) * p.sh; s.D = d; o.add(s); return s; });
    A.fw1 = word('One space\nfor *your team.*', { col: INK, hi: VI }); A.fw2 = word('One for\n*each client.*', { col: INK, hi: VI }); A.m2 = mascot(1.5); A.m2.k = 1; o.add(A.fw1, A.fw2, A.m2);
  });
  set('stitch', o => {
    const p = A.sp = makePhone(TX['f-chat'], .88); p.position.set(0, PH / 2, -3.4); o.add(p);
    A.sF = slab(TX['c-budget'], 3.3, 2.64, 1.5, .34, { side: '#433CC5', glow: .58 }); A.sT = slab(TX['b-thread'], 6.6, 1.02, 1.5, .28, { side: '#5950FF', glow: .6 }); A.sB = slab(TX['b-join'], 3.4, .806, 1.2, .4, { side: '#2f29a3', glow: .5 }); A.sw = word('Chat *stitched*\nto files.', { col: INK, hi: VI }); o.add(A.sF, A.sT, A.sB, A.sw);
  });
  set('city', o => {
    const p = A.cp = makePhone(TX['screen-calendar'], .84); p.rotation.x = -Math.PI / 2; p.position.y = PT / 2; o.add(p);
    A.bld = [['ev1', [520, 1267, 675, 1368], 2.1, 0], ['ev3', [675, 1811, 830, 1913], 3.0, 1], ['ev2', [830, 1404, 985, 1472], 1.6, 2], ['p-fin', [682, 1034, 824, 1088], .75, 3], ['p-qa', [838, 1034, 981, 1088], 1.05, 4], ['p-pub', [993, 1034, 1136, 1088], .6, 5]].map(([n, b, H0, i]) => { const q = onScreen(p, ...b), s = slab(TX[n], q.w * 1.02, q.h * 1.02, 1, .05, { side: i < 3 ? '#433CC5' : '#BEBBFF', glow: .4 }); s.rotation.x = -Math.PI / 2; s.position.set(q.x, PT, -q.y); s.H0 = H0; s.i = i; s.t0 = 11.7 + i * .3; o.add(s); return s; });
    A.cw = word('Meetings and tasks\nin *one calendar.*', { hi: '#D6D4FF' }); A.m4 = mascot(1.05); A.m4.k = 1; o.add(A.cw, A.m4);
  });
  set('night', o => {
    const wall = new T3.Mesh(new T3.RoundedBoxGeometry(6.9, 28, 3, 4, .12), new T3.MeshStandardMaterial({ color: '#1d1950', roughness: .45 })); wall.position.set(0, -1, -1.6); wall.receiveShadow = wall.castShadow = true; o.add(wall);
    A.win = [['t1', -1, 1], ['t2', 1, 1], ['t3', -1, -1], ['t4', 1, -1]].map(([n, x, y]) => { const s = slab(TX[n], 2.72, 4.38, .16, .18, { side: '#0b0a18', glow: 1.25 }); s.position.set(x * 1.52, 7.4 + y * 2.4, .06); o.add(s); const l = new T3.PointLight(n === 't1' ? '#ffb27a' : '#a9a3ff', 11, 12, 1.7); l.position.set(x * 2.1, 7.4 + y * 2.4, 2.6); o.add(l); s.l = l; return s; });
    for (let i = 0; i < 30; i++) { const x = (hash(i, 1) < .5 ? -1 : 1) * (8.5 + hash(i, 2) * 26), h = 6 + hash(i, 3) * 15, b = new T3.Mesh(new T3.RoundedBoxGeometry(3 + hash(i, 4) * 3, h, 3, 3, .3), new T3.MeshStandardMaterial({ color: '#1a1648', roughness: .7 })); b.position.set(x, h / 2, -12 - hash(i, 5) * 32); o.add(b); for (let j = 0; j < 9; j++) if (hash(i * 9 + j, 6) > .4) { const w = new T3.Mesh(new T3.PlaneGeometry(.36, .5), new T3.MeshBasicMaterial({ color: hash(i + j, 7) > .5 ? '#ffffff' : '#8F88FF' })); w.position.set(x + (hash(j, i) - .5) * 2.2, 2 + hash(j, i + 5) * (h - 3), b.position.z + 1.52); o.add(w); } }
    A.nw = word('Private meetings\n*you control.*'); o.add(A.nw);
  });
  set('bridge', o => {
    const p = A.bp = makePhone(TX['screen-share'], .92); p.position.set(0, PH / 2, 0); o.add(p); const q = onScreen(p, 281, 2329, 1159, 2444), b = A.btn = slab(TX['getlink'], q.w, q.h, .3, .12, { side: '#433CC5', glow: .8 }); b.position.set(q.x, PH / 2 + q.y, PT / 2 + .2); o.add(b); A.bq = q;
    A.seg = []; for (let i = 0; i < 9; i++) { const s = new T3.Mesh(new T3.RoundedBoxGeometry(q.w, .2, 1.12, 4, .08), new T3.MeshPhysicalMaterial({ color: '#8d83ff', emissive: '#5950FF', emissiveIntensity: .9, roughness: .15, clearcoat: 1 })); s.castShadow = s.receiveShadow = true; s.z0 = PT / 2 + .85 + i * 1.22; s.y0 = PH / 2 + q.y - .32; o.add(s); A.seg.push(s); }
    A.bf = slab(TX['c-budget'], 1.9, 1.52, .5, .2, { side: '#ffffff', glow: .6 }); o.add(A.bf); A.isl = new T3.Mesh(new T3.CylinderGeometry(1.9, 1.6, 1.1, 64), new T3.MeshPhysicalMaterial({ color: '#ffffff', roughness: .35, clearcoat: .6 })); A.isl.castShadow = A.isl.receiveShadow = true; o.add(A.isl); A.m6 = mascot(1.15); A.m6.k = 1;
    A.bw1 = word('Share your\nfiles *securely.*'); A.bw2 = word('Revoke\n*anytime.*'); o.add(A.bw1, A.bw2, A.m6); A.mir6 = mirror(o, [p, b, A.bf, A.isl, A.m6, ...A.seg]);
  });
}
const drop = (t, land, d = .34) => { const p = clamp((t - land + d) / d); return 1 - p * p; }, bump = (t, t0, a = .06) => t < t0 ? 0 : a * Math.exp(-(t - t0) * 12) * Math.cos((t - t0) * 38);
const CUT = [4.8, 8.4, 11.4, 15.0, 18.6], OUT = 22.2, DIVE = .62;
// every scene places its set, light and camera; `en` is the glide-in after the camera came through the screen
const glide = (t, T0) => 1 - E.outCubic(inv(T0 - DIVE, T0 + .75, t)), back = d => { cam.position.add(v3(0, 0, 1).applyQuaternion(cam.quaternion).multiplyScalar(d)); cam.updateMatrixWorld(); };
const SCENE = [
  t => {
    SETS.tower.visible = true; [A.w1a, A.w1b, A.w2, A.we, A.wg, A.ws, A.mas].forEach(m => m.visible = false); A.pen.visible = t > 3.2; A.cup.visible = t > 2.45; A.cup.position.y = drop(t, 3.0, .5) * 24 + Math.abs(bump(t, 3.0, .35)); A.cup.rotation.z = bump(t, 3.0, .05); A.pen.position.y = .3 + drop(t, 3.6, .34) * 9 + Math.abs(bump(t, 3.6, .3)); A.pen.position.x = 4.9 + (1 - sp(t, 3.3, 60, 13)) * 9; A.pen.rotation.z = -.95 + (1 - sp(t, 3.35, 90, 12)) * 1.2;
    const k = eio(t, 2.0, 3.05), a = Math.min(t, 2.6), A0 = [-3.3 + a * .35, .55 + a * .12, 9.6 - a * .5, .25, pick(7.6, 5.4), 0, pick(66, 74)], B0 = [pick(6.5, 9), pick(10.2, 8), pick(41, 34), pick(-.6, 3), pick(6.4, 5), 0, pick(32, 36)], c = A0.map((v, i) => lerp(v, B0[i], k)); c[2] -= Math.max(0, t - 2.9) * .9; look(...c.slice(0, 6), c[6], .06 * (1 - k)); light('ink', v3(-.6, .75, .75), v3(0, 4, 0), 16, v3(.9, .5 - .25 * k, -1));
    say(A.w1a, t, -1, 2.15, pick(0, .56), pick(.76, .42), 60, pick(.56, .26)); say(A.w1b, t, .6, 2.15, pick(0, .58), pick(.565, .04), 60, pick(.8, .37)); say(A.w2, t, 3.0, 4.35, pick(0, .5), pick(.64, .15), pick(34, 30), pick(.78, .4)); A.mir1.forEach(f => f()); return A.tower.screen;
  },
  t => {
    SETS.floors.visible = true; light('lav', v3(-.55, .8, .7), v3(0, 3, 2), 13, v3(-.6, .8, -1)); look(lerp(-8, 8, eio(t, 4.8, 8.6)), lerp(6.4, 8.4, eio(t, 6.4, 7.4)), pick(31, 25), pick(0, -3.6), pick(5.6, 4.2), 1.2, pick(33, 37)); back(glide(t, 4.8) * 26);
    A.rows.forEach((s, i) => { const t0 = i < 3 ? 5.1 + i * .3 : 6.6 + (i - 3) * .3, u = sp(t, t0, 210, 17) * (i < 3 ? 1 - E.inOutCubic(inv(7.72 + i * .05, 7.9 + i * .05, t)) : 1); let z = PT / 2 + .02 + u * s.D, y = s.hy, x = 0; if (i >= 3) { const l = E.inOutCubic(inv(t0 + .24, t0 + .72, t)), side = i === 3 ? -1 : 1; x = V ? (i === 3 ? .55 : 1.35) * l : side * 2.7 * l; y = lerp(s.hy, s.h / 2 + .02, l * l * l) + Math.sin(l * Math.PI) * .8; z = V ? lerp(z, PT / 2 + s.D + (i === 3 ? 5.6 : 1.5), l) : z + l * 1.6; } s.position.set(x, y, z); s.scale.z = Math.max(.001, u) * s.D; s.visible = t > t0 - .02 && !(i < 3 && t > 8.02); });
    const r = A.rows, hop = (a, b, t0) => { const q = inv(t0, t0 + .34, t); return [lerp(a, b, q), Math.sin(Math.PI * q) * 1.3]; }, top = r[0].hy + r[0].h / 2, cz = r[3].position, on = t > 7.35, h = on ? hop(0, 1, 7.35) : [0, 0]; if (t > 5.55) { const l = 5.95; if (!on) pose(A.m2, 1.05, top + drop(t, l, .4) * 9, PT / 2 + 2.2, bump(t, l, .22), .1); else pose(A.m2, lerp(1.05, cz.x + .6, h[0]), lerp(top, cz.y + r[3].h / 2, h[0] * h[0]) + h[1], lerp(PT / 2 + 2.2, cz.z - 1.2, h[0]), bump(t, 7.69, .2), .1); } else A.m2.visible = false; wink(A.m2, t, 6.4);
    say(A.fw1, t, 5.0, 6.45, pick(0, -.5), pick(.74, .3), pick(40, 11), pick(.74, .42)); say(A.fw2, t, 6.7, 7.95, pick(0, -.5), pick(.74, .3), pick(40, 11), pick(.7, .4)); return A.fp.screen;
  },
  t => {
    SETS.stitch.visible = true; const T = t - 8.4; light('white', v3(-.55, .85, .7), v3(0, 2, 0), 11, v3(.7, .7, -1)); look(lerp(4.6, 1.4, clamp(T / 3)), 5.2, pick(25, 18), pick(.1, -2.8), pick(4.7, 3.7), 0, pick(34, 36)); back(glide(t, 8.4) * 20);
    const lift = track(t, [[0, 0], [10.35, 1.5], [10.8, .7]], 120, 13), tw = track(t, [[0, 0], [10.35, .16], [10.8, -.05]], 90, 10); const ex = Math.pow(inv(10.62, 11.0, t), 2) * 14, put = (m, x, y, f, rz) => { m.position.set(x, y + f * 13 + lift + ex, .75 + ex * .2); m.rotation.z = rz * f + tw * .35 - ex * .02; m.visible = f < .985; };
    put(A.sF, -1.4, 1.32 + bump(t, 8.7, .1), drop(t, 8.7), .3); put(A.sT, .1, 3.17 + bump(t, 9.3, .12), drop(t, 9.3), -.25); put(A.sB, 1.6, 4.1 + bump(t, 9.9, .1), drop(t, 9.9), .3); say(A.sw, t, 8.45, 10.95, pick(0, -.56), pick(.76, .3), 10, pick(.78, .38)); return A.sp.screen;
  },
  t => {
    SETS.city.visible = true; const T = t - 11.4, an = lerp(-1.2, 1.15, eio(T, .1, 3.7)); light('indigo', v3(Math.sin(an) * 1.1, .72 - .2 * an * an, .5), v3(0, 0, 0), 9, v3(Math.sin(an), .5, -1)); look(lerp(-7, 4.5, clamp(T / 3.6)), pick(12.5, 9.5), pick(15.5, 12), pick(0, -2.6), pick(1.2, .6), pick(-.6, 0), pick(35, 40)); back(glide(t, 11.4) * 14);
    A.bld.forEach(s => { const u = sp(t, s.t0, 170, 13); s.scale.z = .02 + Math.max(0, u) * s.H0 * (1 - E.inOutCubic(inv(14.2 + s.i * .03, 14.42 + s.i * .03, t))); s.position.y = PT + .03 + s.scale.z; });
    // the mark hops from roof to roof as they rise
    const i = clamp(Math.floor((t - 11.7) / .3), 0, 5), b = A.bld[i], a = A.bld[Math.max(0, i - 1)], q = clamp((t - (11.7 + i * .3)) / .3), e = E.inOutCubic(q), last = t > 13.5; if (t > 11.7) { const P = last ? b.position : null, x = last ? P.x : lerp(a.position.x, b.position.x, e), z = last ? P.z : lerp(a.position.z, b.position.z, e), y = last ? P.y : lerp(a.position.y, b.position.y, e) + Math.sin(Math.PI * q) * 1.3 + (i === 0 ? drop(t, 12, .3) * 6 : 0); pose(A.m4, x, y + .02, z, last ? bump(t, 13.5, .2) : 0, -.2 + .2 * Math.sin(t * 2)); } else A.m4.visible = false; if (t > 14.2) A.m4.position.y += Math.pow(inv(14.2, 14.62, t), 2) * 12; wink(A.m4, t, 13.75);
    say(A.cw, t, 11.5, 14.5, pick(0, -.5), pick(.76, .42), 11, pick(.84, .44)); return A.cp.screen;
  },
  t => {
    SETS.night.visible = true; const T = clamp((t - 15) / 3.6); light('night', v3(-.5, .5, .7), v3(0, 6, 0), 14, v3(-.8, .3, -1)); look(lerp(6.5, 2.2, E.outCubic(T)), lerp(1.6, 4.2, T), pick(24, 21), pick(.1, -4.2), pick(8.6, 7.6), 0, pick(38, 42)); back(glide(t, 15) * 18);
    A.win.forEach((s, i) => { const o = i ? eio(t, 16.8 + (i - 1) * .3, 16.88 + (i - 1) * .3) : 0; s.face.material.emissiveIntensity = lerp(i ? .62 : .95, .012, o); s.face.material.color.setScalar(lerp(1, .08, o)); s.l.intensity = 11 * (1 - o); }); say(A.nw, t, 15.15, 18.1, pick(0, -.5), pick(.74, .36), pick(16, 15), pick(.8, .42)); return A.win[3].face;
  },
  t => {
    SETS.bridge.visible = true; const T = clamp((t - 18.6) / 3.6), cut = 20.85; light('night', v3(-.5, .8, .6), v3(0, 4, 4), 14, v3(-.7, .5, -1)); hemi.intensity = 1.25; sun.intensity = 2.2; look(lerp(17, 14, T), lerp(12.5, 11, T), pick(30, 22), pick(.5, -4.5), pick(4.3, 3.6), pick(6.6, 5), pick(41, 42)); back(glide(t, 18.6) * 22);
    const pr = Math.sin(Math.PI * inv(18.95, 19.15, t)), q = A.bq; A.btn.position.z = PT / 2 + .2 - pr * .17; const yb = A.seg[0].y0, zEnd = A.seg[8].z0 + 1.9;
    A.seg.forEach((s, i) => { const u = sp(t, 19.05 + i * .055, 300, 20), f = Math.max(0, t - cut - (8 - i) * .035 - .02); s.position.set(q.x, yb - f * f * 22, s.z0); s.rotation.set(f * (i % 2 ? 3 : -2.4), 0, f * (i % 3 - 1) * 2); s.scale.setScalar(Math.max(.001, u)); s.visible = t > 19.03 + i * .055 && s.position.y > -.5; });
    A.isl.position.set(0, yb - .62, zEnd); const sl = eio(t, 19.5, 20.15), bk = eio(t, cut - .32, cut + .02); A.bf.position.set(q.x, yb + .1 + .76 + Math.sin((sl - bk) * Math.PI) * .25, lerp(PT / 2 + 1.0, zEnd - .1, sl * (1 - bk))); A.bf.rotation.y = .35 * (sl - bk); A.bf.visible = t > 19.3; if (t > cut) { const f = E.outCubic(inv(cut, cut + .35, t)); A.bf.position.y += f * 1.4; A.bf.position.z = lerp(PT / 2 + 1.0, PT / 2 + .6, f); }
    if (t > 19.3) { pose(A.m6, A.bf.position.x, A.bf.position.y + .76, A.bf.position.z - .25, bump(t, 20.15, .15), A.bf.rotation.y + .1, (sl - bk > .02 && sl - bk < .98) ? -.12 : 0); } else A.m6.visible = false; wink(A.m6, t, 21.5); A.mir6.forEach(f => f());
    say(A.bw1, t, 18.75, 20.5, pick(0, -.5), pick(.77, .4), pick(12, 11), pick(.72, .42)); say(A.bw2, t, 20.7, 21.85, pick(0, -.5), pick(.77, .4), pick(12, 11), pick(.6, .34)); return A.bp.screen;
  },
  t => {
    SETS.tower.visible = true; const T = Math.max(0, t - OUT); [A.w1a, A.w1b, A.w2, A.we, A.wg, A.ws, A.mas].forEach(m => m.visible = false); A.pen.visible = false; A.cup.visible = true; A.cup.position.y = 0; A.cup.rotation.z = 0; light('ink', v3(-.6, .75, .75), v3(0, 5, 0), 17, v3(.8, .3, -1));
    look(lerp(pick(7, 11), pick(2.5, 6), E.outCubic(inv(0, 4, T))), lerp(8.5, 6.8, E.outCubic(inv(0, 4, T))), pick(44, 40) - T * .6, pick(0, 4.2), pick(6.2, 6.5), 0, pick(34, 36));
    const land = 23.4; if (t > land - .5) pose(A.mas, 0, PH + drop(t, land, .42) * 14 - .02, 0, bump(t, land, .22), .1 + .12 * Math.sin(T * 1.6)); wink(A.mas, t, 25.2);
    say(A.we, t, 23.75, 99, pick(0, .5), pick(.74, .42), pick(46, 30), pick(.6, .36)); say(A.wg, t, 24.3, 99, pick(0, .5), pick(-.56, -.14), pick(26, 30), pick(.66, .36)); say(A.ws, t, 24.5, 99, pick(0, .5), pick(-.645, -.3), pick(26, 30), pick(.52, .28)); A.mir1.forEach(f => f()); return A.tower.screen;
  },
];
const buf = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }, CA = buf(), CB = buf();
const shoot = c => { sky.position.copy(cam.position); R.render(S, cam); const q = c.getContext('2d'); q.drawImage(R.domElement, 0, 0, W, H); };
const stage = (k, t) => { for (const n in SETS) SETS[n].visible = false; return SCENE[k](t); };
// push the camera onto a screen until it fills the frame. p 0..1
function dive(mesh, p) {
  mesh.updateWorldMatrix(true, false); const bb = mesh.geometry.boundingBox || (mesh.geometry.computeBoundingBox(), mesh.geometry.boundingBox), hw = (bb.max.x - bb.min.x) / 2, hh = (bb.max.y - bb.min.y) / 2, q = new T3.Quaternion(), pos = new T3.Vector3(), sc = new T3.Vector3(); mesh.matrixWorld.decompose(pos, q, sc);
  const th = Math.tan(cam.fov * Math.PI / 360), d = .8 * Math.min(hw / (th * cam.aspect), hh / th), to = pos.clone().add(v3(0, 0, d).applyQuaternion(q)); cam.position.lerp(to, p); cam.quaternion.slerp(q, clamp(p * 1.15)); cam.updateMatrixWorld();
  const r = Math.min(hw, hh) * .28, P = roundedShape(hw * 2, hh * 2, r).getPoints(8).map(v => v3(v.x, v.y, 0).applyMatrix4(mesh.matrixWorld).project(cam)).map(v => [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]), xs = P.map(a => a[0]), ys = P.map(a => a[1]);
  return { P, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}
// show picture B inside the screen outlined by Q
function through(Q, a) { const q = CA.getContext('2d'), s = Math.min(1, Math.max((Q.x1 - Q.x0) / W, (Q.y1 - Q.y0) / H)), e = clamp((s - .55) / .45), fit = (c, lo, hi, half) => Math.max(hi - half, Math.min(lo + half, c)),   // always cover the visible part of the opening
    cx = fit(lerp((Q.x0 + Q.x1) / 2, W / 2, e), Math.max(0, Q.x0), Math.min(W, Q.x1), W * s / 2), cy = fit(lerp((Q.y0 + Q.y1) / 2, H / 2, e), Math.max(0, Q.y0), Math.min(H, Q.y1), H * s / 2); q.save(); q.beginPath(); Q.P.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.clip(); q.globalAlpha = a; q.drawImage(CB, cx - W * s / 2, cy - H * s / 2, W * s, H * s); q.restore(); }
function draw(t) {
  let k = CUT.filter(c => t >= c).length, bloom = [.3, .1, .06, .12, .42, .42, .3]; if (t >= OUT) k = 6;
  const nx = k < 5 ? CUT[k] : null;
  if (k === 6 && t < OUT + 1.0) { stage(5, t); shoot(CB); const m = stage(6, t), p = 1 - E.inOutCubic(inv(OUT - .15, OUT + 1.05, t)), Q = dive(m, p); shoot(CA); through(Q, 1 - inv(OUT + .5, OUT + .95, t)); }
  else if (nx !== null && t > nx - DIVE) { stage(k + 1, t); shoot(CB); const m = stage(k, t), p = Math.pow(inv(nx - DIVE, nx, t), 2.6), Q = dive(m, p); shoot(CA); through(Q, clamp((t - nx + DIVE * .8) / (DIVE * .45))); }
  else { stage(k, t); shoot(CA); }
  finish(t, { bloom: bloom[k] });
}
// lens: bloom, a soft edge, a little grain
const BL = document.createElement('canvas'); BL.width = W >> 2; BL.height = H >> 2; const bg = BL.getContext('2d'); const GR = document.createElement('canvas'); GR.width = GR.height = 256; { const q = GR.getContext('2d'), d = q.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 128 + (hash(i, 77) - .5) * 120; d.data.set([v, v, v, 255], i * 4); } q.putImageData(d, 0, 0); }
function finish(t, { bloom }) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(CA, 0, 0);
  bg.globalCompositeOperation = 'source-over'; bg.filter = 'blur(16px)'; bg.drawImage(CA, 0, 0, BL.width, BL.height); bg.filter = 'none'; bg.globalCompositeOperation = 'multiply'; bg.drawImage(BL, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = bloom; g.drawImage(BL, 0, 0, W, H);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; const G = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .55, W / 2, H / 2, Math.hypot(W, H) * .58); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(1, 'rgba(206,202,240,1)'); g.fillStyle = G; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .04; const f = Math.round(t * 30), ox = hash(f, 1) * 256 | 0, oy = hash(f, 2) * 256 | 0; for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) g.drawImage(GR, x, y); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}
window.renderFrame = i => draw(i / FPS);
(async () => { await Promise.all(['600', '450'].map(w => document.fonts.load(`${w} 100px Geist`))); await Promise.all([...NAMES, 'r-q4', 'r-mkt', 'r-dev', 'r-client', 'r-brand', 'c-budget', 'b-thread', 'b-join', 'screen-calendar', 'screen-share', 'ev1', 'ev2', 'ev3', 'p-fin', 'p-qa', 'p-pub', 't1', 't2', 't3', 't4', 'getlink'].map(loadT)); bakeEnv(); build(); window.ready = true; })().catch(e => console.error(e.stack));
