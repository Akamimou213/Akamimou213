// Drumee mobile launch: the phone is a building. three.js set, every UI surface is the app's own pixels. Pure draw(t).
const FPS = +(new URLSearchParams(location.search).get('fps') || 30);
const { clamp, lerp, inv, E, spring, track, hash, mixHex } = Motion, T3 = THREE;
const Q = new URLSearchParams(location.search), [W, H] = (Q.get('size') || '1080x1920').split('x').map(Number), V = H > W, SS = +(Q.get('ss') || 1);
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
const R = new T3.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W * SS, H * SS, false);
R.toneMapping = T3.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap;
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
  const fr = new T3.Mesh(G, new T3.MeshStandardMaterial({ color: '#8d8a96', metalness: 1, roughness: .28 })); fr.castShadow = fr.receiveShadow = true; o.add(fr);
  const bz = new T3.Mesh(new T3.ShapeGeometry(roundedShape(PW - .09, PH - .09, rr - .045), 24), new T3.MeshPhysicalMaterial({ color: '#050507', roughness: .12, clearcoat: 1 })); bz.position.z = PT / 2 + .003; o.add(bz);
  const sw = PW - .27, sh = PH - .27, sc = new T3.Mesh(uvBox(new T3.ShapeGeometry(roundedShape(sw, sh, rr - .13), 24), sw, sh), new T3.MeshPhysicalMaterial({ color: '#222', map: tex, emissive: '#fff', emissiveMap: tex, emissiveIntensity: glow, roughness: .3, clearcoat: .5, clearcoatRoughness: .08, envMapIntensity: .3 })); sc.position.z = PT / 2 + .008; o.add(sc); o.screen = sc; o.sw = sw; o.sh = sh;
  for (const [x, y, h] of [[-1, 2.6, .42], [-1, 1.75, .8], [-1, .75, .8], [1, 1.6, 1.2]]) { const b = new T3.Mesh(new T3.RoundedBoxGeometry(.07, h, .16, 3, .03), fr.material); b.position.set(x * (PW / 2 + .01), y, 0); b.castShadow = true; o.add(b); }
  const back = new T3.Mesh(new T3.ShapeGeometry(roundedShape(PW - .12, PH - .12, rr - .06), 24), new T3.MeshPhysicalMaterial({ color: '#2b2664', roughness: .35, clearcoat: .6 })); back.rotation.y = Math.PI; back.position.z = -PT / 2 - .003; o.add(back);
  return o;
}
// place something where it sits on the real screen. box in store-image pixels (screen 954 x 2069 at 243, 428)
const onScreen = (ph, x0, y0, x1, y1) => ({ x: ((x0 + x1) / 2 - 243) / 954 * ph.sw - ph.sw / 2, y: ph.sh / 2 - ((y0 + y1) / 2 - 428) / 2069 * ph.sh, w: (x1 - x0) / 954 * ph.sw, h: (y1 - y0) / 2069 * ph.sh });
// ---------- type that stands in the set
function word(s, h, { col = '#fff', wdth = 75, wt = 800, glow = .0, ls = -.005, cast = true } = {}) {
  const px = 300, c = document.createElement('canvas'), q = c.getContext('2d'), f = `${wt} ${px}px Bri`; const setF = () => { q.font = f; q.fontStretch = wdth < 80 ? 'condensed' : 'normal'; q.letterSpacing = `${ls * px}px`; }; setF(); const L = s.split('\n'), w = Math.max(...L.map(l => q.measureText(l).width)) + 40; c.width = w; c.height = px * (.86 * L.length + .3); setF(); q.fillStyle = '#fff'; q.textBaseline = 'alphabetic'; L.forEach((l, i) => q.fillText(l, 20, px * (.86 * i + .84)));
  const t = new T3.CanvasTexture(c); t.anisotropy = 8; const hh = h * c.height / px, ww = h * c.width / px, m = new T3.Mesh(new T3.PlaneGeometry(ww, hh), new T3.MeshBasicMaterial({ color: col, alphaMap: t, transparent: true, depthWrite: false, fog: false, toneMapped: false, side: T3.DoubleSide }));
  m.customDepthMaterial = new T3.MeshDepthMaterial({ depthPacking: T3.RGBADepthPacking, alphaMap: t, alphaTest: .5, side: T3.DoubleSide }); m.castShadow = cast; m.ww = ww; m.hh = hh; return m;
}
// ---------- sky + light rig
const skyU = { top: { value: new T3.Color() }, mid: { value: new T3.Color() }, hor: { value: new T3.Color() }, sun: { value: v3(0, 0, -1) }, sunC: { value: new T3.Color() }, k: { value: 1 } };
const sky = new T3.Mesh(new T3.SphereGeometry(180, 48, 32), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 top,mid,hor,sun,sunC;uniform float k;float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 v=normalize(d);float h=clamp(v.y,0.,1.);vec3 c=mix(hor,mid,smoothstep(0.,.28,h));c=mix(c,top,smoothstep(.18,.85,h));float s=max(dot(v,normalize(sun)),0.);c+=sunC*(pow(s,900.)*3.*k+pow(s,28.)*.55*k+pow(s,5.)*.22*k);c+=(n(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }));
S.add(sky); const sun = new T3.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 5; S.add(sun, sun.target); const hemi = new T3.HemisphereLight('#fff', '#888', 1); S.add(hemi);
S.fog = new T3.Fog('#fff', 20, 90);
const PAL = {
  dusk: { top: '#1b1450', mid: '#b3459a', hor: '#ff9a56', sunC: '#ffb36b', sun: '#ffb27a', si: 4.6, sky: '#8f7bff', gr: '#ff9d6e', hi: 1.15, floor: '#6d4a7c', fog: '#e0805f', env: .75 },
  violet: { top: '#2417a8', mid: '#5b49f2', hor: '#a78dff', sunC: '#ffd9b0', sun: '#ffe6cf', si: 4.4, sky: '#a79bff', gr: '#5a3be0', hi: 1.5, floor: '#4a37df', fog: '#8a74fb', env: .8 },
  coral: { top: '#ff5a3c', mid: '#ff7d55', hor: '#ffb187', sunC: '#fff0cf', sun: '#fff0dc', si: 4.4, sky: '#ffd2c0', gr: '#ff6a4a', hi: 1.5, floor: '#ff6846', fog: '#ff9a72', env: .8 },
  gold: { top: '#e2589a', mid: '#ff9a7a', hor: '#ffd99a', sunC: '#fff2c9', sun: '#ffd9a0', si: 5, sky: '#ffc2d6', gr: '#ff9d6e', hi: 1.25, floor: '#f08a78', fog: '#ffbf94', env: .8 },
  night: { top: '#04040f', mid: '#110c38', hor: '#3a2280', sunC: '#6b5cff', sun: '#8a7dff', si: 1.3, sky: '#3a34a8', gr: '#120d30', hi: .7, floor: '#14102e', fog: '#1c1348', env: .5 },
};
function light(p, dir, tgt = v3(0, 0, 0), ext = 14) { const a = PAL[p]; skyU.top.value.set(a.top); skyU.mid.value.set(a.mid); skyU.hor.value.set(a.hor); skyU.sunC.value.set(a.sunC); skyU.sun.value.copy(dir).normalize(); sun.color.set(a.sun); sun.intensity = a.si; sun.position.copy(tgt).addScaledVector(dir.clone().normalize(), 60); sun.target.position.copy(tgt); sun.target.updateMatrixWorld(); const c = sun.shadow.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.near = 1; c.far = 140; c.updateProjectionMatrix(); hemi.color.set(a.sky); hemi.groundColor.set(a.gr); hemi.intensity = a.hi; S.fog.color.set(a.fog); floor.material.color.set(a.floor); S.environment = ENV[p]; S.environmentIntensity = a.env; sky.position.copy(cam.position); }
const floor = new T3.Mesh(new T3.CircleGeometry(170, 64), new T3.MeshStandardMaterial({ roughness: .82, metalness: 0 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
const ENV = {}; function bakeEnv() { const pm = new T3.PMREMGenerator(R), s2 = new T3.Scene(), dome = sky.clone(); s2.add(dome); for (const p in PAL) { const a = PAL[p]; skyU.top.value.set(a.top); skyU.mid.value.set(a.mid); skyU.hor.value.set(a.hor); skyU.sunC.value.set(a.sunC); skyU.sun.value.set(-.6, .25, .6); dome.position.set(0, 0, 0); ENV[p] = pm.fromScene(s2, .02).texture; } }
const look = (x, y, z, tx, ty, tz, fov = 30, roll = 0) => { cam.position.set(x, y, z); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.fov = V ? fov : fov * .72; cam.lookAt(tx, ty, tz); cam.updateProjectionMatrix(); sky.position.copy(cam.position); };
const SETS = {}; const set = (n, fn) => { const o = new T3.Group(); o.visible = false; S.add(o); SETS[n] = o; fn(o); return o; };


// ================================================================ sets
const pick = (a, b) => V ? a : b, NAMES = ['f-home', 'f-files', 'f-chat', 'f-home-d', 'f-files-d', 'f-chat-d'];
const A = {}, MARKD = 'M13.8633 0C18.4888 0 21.014 2.05739 24.458 5.33105C24.458 5.33105 25.7258 6.48589 27.8027 5.70996C32.5213 4.32415 39.9138 2.19138 44.8301 2.7998C50.935 3.55539 52.4044 6.61606 53.458 8.44434C54.388 10.1023 55.495 12.434 55.9043 16.499C58.9614 18.9485 60.9998 22.8579 61 26.9658C61 32.421 58.1729 36.9157 53.502 38.9053C52.4539 45.1003 46.6739 50 40.2598 50C37.2483 49.9999 34.4489 48.8621 32.2471 47.1182C30.0451 48.8621 27.3007 50 24.2891 50C18.8357 50 14.5128 46.471 12.5928 41.6426C5.74724 41.1491 0 35.4875 0 28.4268C0 24.5799 1.07267 21.8533 3.63965 19.4141C3.26953 16.6819 3.20157 10.9754 3.76758 8.83301C4.48649 3.83702 8.73243 0 13.8633 0Z';
// type is pinned to the lens (nx, ny in -1..1, width as a share of the frame) but lives at a real depth, so the set can stand in front of it
function pin(m, nx, ny, d, wf, { tilt = 0, dy = 0, a = 1 } = {}) { cam.updateMatrixWorld(); const h = 2 * d * Math.tan(cam.fov * Math.PI / 360), w = h * cam.aspect, p = v3(nx * w / 2, ny * h / 2 + dy * h, -d); m.position.copy(p.applyMatrix4(cam.matrixWorld)); m.quaternion.copy(cam.quaternion); if (tilt) m.rotateZ(tilt); m.scale.setScalar(wf * w / m.ww); m.material.opacity = a; m.visible = a > .01; }
// a line of type arrives in 0.35 s and leaves in 0.2 s
const say = (m, t, t0, t1, nx, ny, d, wf, o = {}) => { if (t < t0 || t > t1 + .2) { m.visible = false; return; } const p = sp(t, t0, 240, 24), q = eio(t, t1, t1 + .2); pin(m, nx, ny, d, wf * (.94 + .06 * p), { ...o, dy: (1 - p) * -.05 + q * .05, a: clamp((t - t0) / .12) * (1 - q) }); };
function mascot(size, col = '#ffffff') {
  const pe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pe.setAttribute('d', MARKD); const L = pe.getTotalLength(), k = size / 61, P = []; for (let i = 0; i < 180; i++) { const q = pe.getPointAtLength(L * i / 180); P.push(new T3.Vector2((q.x - 30.5) * k, (25 - q.y) * k)); }
  const G = new T3.ExtrudeGeometry(new T3.Shape(P), { depth: size * .16, bevelEnabled: true, bevelThickness: size * .09, bevelSize: size * .035, bevelOffset: -size * .035, bevelSegments: 12, curveSegments: 12 }); G.translate(0, 0, -size * .08);
  const o = new T3.Group(), b = new T3.Mesh(G, new T3.MeshPhysicalMaterial({ color: col, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 })); b.castShadow = b.receiveShadow = true; o.add(b); o.eyes = [32.18, 43.56].map(x => { const e = new T3.Mesh(new T3.CapsuleGeometry(4.16 * k, 7.2 * k, 8, 24), new T3.MeshPhysicalMaterial({ color: '#17143d', roughness: .1, clearcoat: 1 })); e.position.set((x - 30.5) * k, (25 - 21.5) * k, size * .155); e.scale.z = .35; o.add(e); return e; }); o.base = 25 * k; return o;
}
function build() {
  set('tower', o => {
    const p = A.tower = makePhone(TX['f-home-d'], 1.15); p.position.y = PH / 2; o.add(p);
    const cer = new T3.MeshPhysicalMaterial({ color: '#f4efe9', roughness: .3, clearcoat: .6 }), pr = [[0, 0], [2.0, 0], [2.35, .12], [2.62, .9], [2.72, 3], [2.75, 6.1], [2.68, 6.22], [2.58, 6.1], [2.5, 3], [2.38, 1], [2, .4], [0, .4]].map(a => new T3.Vector2(...a)), cup = new T3.Mesh(new T3.LatheGeometry(pr, 96), cer); cup.castShadow = cup.receiveShadow = true;
    const cof = new T3.Mesh(new T3.CircleGeometry(2.55, 64), new T3.MeshPhysicalMaterial({ color: '#2a130a', roughness: .08, clearcoat: 1 })); cof.rotation.x = -Math.PI / 2; cof.position.y = 5.3; const hd = new T3.Mesh(new T3.TorusGeometry(1.35, .3, 24, 60, Math.PI * 1.15), cer); hd.position.set(2.6, 3.3, 0); hd.rotation.z = -Math.PI * .57; hd.castShadow = true;
    const c = A.cup = new T3.Group(); c.add(cup, cof, hd); c.position.set(-5.9, 0, -4.6); c.rotation.y = 2.4; o.add(c);
    const pen = A.pen = new T3.Group(), b1 = new T3.Mesh(new T3.CylinderGeometry(.3, .3, 9.4, 6), new T3.MeshPhysicalMaterial({ color: '#ffb02e', roughness: .35, clearcoat: .7 })), b2 = new T3.Mesh(new T3.CylinderGeometry(.3, .07, .85, 6), new T3.MeshStandardMaterial({ color: '#e9c99b', roughness: .8 })), b3 = new T3.Mesh(new T3.CylinderGeometry(.09, .01, .24, 6), new T3.MeshStandardMaterial({ color: '#222' })), b4 = new T3.Mesh(new T3.CylinderGeometry(.31, .31, .5, 24), new T3.MeshStandardMaterial({ color: '#c9c9cf', metalness: 1, roughness: .3 })), b5 = new T3.Mesh(new T3.CylinderGeometry(.29, .29, .55, 24), new T3.MeshStandardMaterial({ color: '#ff8f8f', roughness: .7 }));
    b2.position.y = -5.12; b3.position.y = -5.6; b4.position.y = 4.95; b5.position.y = 5.4; pen.add(b1, b2, b3, b4, b5); pen.children.forEach(m => m.castShadow = true); pen.rotation.set(Math.PI / 2, 0, -.95); pen.position.set(4.9, .3, 4.2); o.add(pen);
    A.w1a = word('This is', 2, { glow: 1, cast: false }); A.w1b = word('an office.', 2, { glow: 1, cast: false }); A.w2 = word('It fits in\nyour pocket.', 2, { glow: .8, cast: false }); A.mas = mascot(3.1); A.we = word('Built to\nbe yours.', 2, { glow: .8, cast: false }); A.wg = word('Get the Drumee app', 1, { glow: .9, cast: false, wdth: 100, wt: 700, ls: -.01 }); A.ws = word('App Store  ·  Google Play', 1, { glow: .9, cast: false, wdth: 100, wt: 500, ls: 0 }); o.add(A.w1a, A.w1b, A.w2, A.mas, A.we, A.wg, A.ws);
  });
  set('floors', o => {
    const p = A.fp = makePhone(TX['f-home'], .46); p.position.y = PH / 2; o.add(p);
    A.rows = [['r-q4', 417, 3.4], ['r-mkt', 477, 2.5], ['r-dev', 537, 3.0], ['r-client', 637, 3.2], ['r-brand', 697, 3.2]].map(([n, y, d], i) => { const w = 398 / 430 * p.sw, h = 58 / 932 * p.sh, s = slab(TX[n], w, h, 1, .13, { side: i < 3 ? '#d9d2ff' : '#ff8a5c', glow: .3 }); s.hy = PH / 2 + (.5 - y / 932) * p.sh; s.D = d; o.add(s); return s; });
    A.fw1 = word('One space for\nyour team.', 1, { glow: .9, cast: false }); A.fw2 = word('One for each\nclient.', 1, { col: '#ffd3bd', glow: .9, cast: false }); o.add(A.fw1, A.fw2);
  });
  set('stitch', o => {
    A.sF = slab(TX['c-budget'], 3.3, 2.64, 1.5, .34, { side: '#e4e0f5', glow: .2 }); A.sT = slab(TX['b-thread'], 6.6, 1.02, 1.5, .28, { side: '#f3efff', glow: .22 }); A.sB = slab(TX['b-join'], 3.4, .806, 1.2, .4, { side: '#433CC6', glow: .5 }); A.sK = slab(TX['b-kick'], 4.6, .745, 1.2, .37, { side: '#ffffff', glow: .4 }); o.add(A.sF, A.sT, A.sB, A.sK);
    A.sw = word('Chat stitched\nto files.', 1, { glow: .9, cast: false }); o.add(A.sw);
  });
  set('city', o => {
    const p = A.cp = makePhone(TX['screen-calendar'], .5); p.rotation.x = -Math.PI / 2; p.position.y = PT / 2; o.add(p);
    A.bld = [['ev1', [520, 1267, 675, 1368], 2.1, 0], ['ev3', [675, 1811, 830, 1913], 3.0, 1], ['ev2', [830, 1404, 985, 1472], 1.6, 2], ['p-fin', [682, 1034, 824, 1088], .75, 3], ['p-qa', [838, 1034, 981, 1088], 1.05, 4], ['p-pub', [993, 1034, 1136, 1088], .6, 5]].map(([n, b, H0, i]) => { const q = onScreen(p, ...b), s = slab(TX[n], q.w * 1.02, q.h * 1.02, 1, .05, { side: i < 3 ? '#6f63ff' : '#ffb03a', glow: .25 }); s.rotation.x = -Math.PI / 2; s.position.set(q.x, PT, -q.y); s.H0 = H0; s.i = i; o.add(s); return s; });
    A.cw = word('Meetings and tasks\nin one calendar.', 1, { glow: .9, cast: false }); o.add(A.cw);
  });
  set('night', o => {
    const wall = new T3.Mesh(new T3.RoundedBoxGeometry(6.9, 26, 3, 4, .12), new T3.MeshStandardMaterial({ color: '#1b1838', roughness: .6 })); wall.position.set(0, 0, -1.6); wall.receiveShadow = wall.castShadow = true; o.add(wall);
    A.win = [['t1', -1, 1], ['t2', 1, 1], ['t3', -1, -1], ['t4', 1, -1]].map(([n, x, y]) => { const s = slab(TX[n], 2.72, 4.38, .16, .18, { side: '#0b0a18', glow: 1.25 }); s.position.set(x * 1.52, 7.4 + y * 2.4, .06); o.add(s); const l = new T3.PointLight(n === 't1' ? '#ff9a4d' : '#bcc4ff', 9, 12, 1.7); l.position.set(x * 2.1, 7.4 + y * 2.4, 2.6); o.add(l); s.l = l; return s; });
    for (let i = 0; i < 26; i++) { const x = (hash(i, 1) < .5 ? -1 : 1) * (9 + hash(i, 2) * 26), h = 6 + hash(i, 3) * 15, b = new T3.Mesh(new T3.BoxGeometry(3 + hash(i, 4) * 3, h, 3), new T3.MeshStandardMaterial({ color: '#141032', roughness: .9 })); b.position.set(x, h / 2, -14 - hash(i, 5) * 34); o.add(b); for (let j = 0; j < 7; j++) if (hash(i * 9 + j, 6) > .45) { const w = new T3.Mesh(new T3.PlaneGeometry(.4, .55), new T3.MeshBasicMaterial({ color: hash(i + j, 7) > .5 ? '#ffb56b' : '#9d93ff' })); w.position.set(x + (hash(j, i) - .5) * 2.2, 2 + hash(j, i + 5) * (h - 3), b.position.z + 1.52); o.add(w); } }
    A.nw = word('Private meetings\nyou control.', 1, { glow: 1, cast: false }); o.add(A.nw);
  });
  set('bridge', o => {
    const p = A.bp = makePhone(TX['screen-share'], .7); p.position.set(0, PH / 2, 0); o.add(p); const q = onScreen(p, 281, 2329, 1159, 2444), b = A.btn = slab(TX['getlink'], q.w, q.h, .3, .12, { side: '#433CC6', glow: .8 }); b.position.set(q.x, PH / 2 + q.y, PT / 2 + .2); o.add(b); A.bq = q;
    A.seg = []; for (let i = 0; i < 9; i++) { const s = new T3.Mesh(new T3.RoundedBoxGeometry(q.w, .2, 1.12, 4, .08), new T3.MeshPhysicalMaterial({ color: '#8d83ff', emissive: '#6a5cff', emissiveIntensity: .9, roughness: .15, clearcoat: 1 })); s.castShadow = s.receiveShadow = true; s.z0 = PT / 2 + .85 + i * 1.22; s.y0 = PH / 2 + q.y - .32; o.add(s); A.seg.push(s); }
    A.bf = slab(TX['c-budget'], 1.9, 1.52, .5, .2, { side: '#ffffff', glow: .45 }); o.add(A.bf); A.isl = new T3.Mesh(new T3.CylinderGeometry(1.9, 1.5, 1.1, 64), new T3.MeshPhysicalMaterial({ color: '#ff7a4d', roughness: .35, clearcoat: .6 })); A.isl.castShadow = A.isl.receiveShadow = true; o.add(A.isl);
    A.bw1 = word('Share your\nfiles securely.', 1, { glow: 1, cast: false }); A.bw2 = word('Revoke\nanytime.', 1, { col: '#ffb394', glow: 1, cast: false }); o.add(A.bw1, A.bw2);
  });
}
const drop = (t, land, d = .34) => { const p = clamp((t - land + d) / d); return 1 - p * p; }, bump = (t, t0, a = .06) => t < t0 ? 0 : a * Math.exp(-(t - t0) * 12) * Math.cos((t - t0) * 38);
function draw(t) {
  for (const k in SETS) SETS[k].visible = false; const at = n => { SETS[n].visible = true; }; let post = { bloom: .22 };
  if (t < 4.8 || t >= 22.2) {
    at('tower'); const end = t >= 22.2, T = end ? t - 22.2 : t; [A.w1a, A.w1b, A.w2, A.we, A.wg, A.ws, A.mas].forEach(m => m.visible = false); A.pen.visible = !end && t > 3.2; A.cup.visible = end || t > 2.45; A.cup.position.y = end ? 0 : drop(t, 3.0, .5) * 24 + Math.abs(bump(t, 3.0, .35)); A.cup.rotation.z = end ? 0 : bump(t, 3.0, .05); A.pen.position.y = .3 + drop(t, 3.6, .4) * 14 + Math.abs(bump(t, 3.6, .3)); A.pen.rotation.z = -.95 + (1 - sp(t, 3.35, 90, 12)) * 1.6;
    if (!end) {
      const k = eio(t, 2.0, 3.05), a = Math.min(t, 2.6); const A0 = [-3.3 + a * .35, .55 + a * .12, 9.6 - a * .5, .25, pick(7.6, 5.4), 0, pick(66, 74)], B0 = [pick(6.5, 9), pick(10.2, 8), pick(41, 34), pick(-.6, pick(0, 3)), pick(6.4, 5), 0, pick(32, 36)], c = A0.map((v, i) => lerp(v, B0[i], k)); c[2] -= Math.max(0, t - 2.9) * .9; look(...c.slice(0, 6), c[6], .06 * (1 - k)); light('dusk', v3(-.55, .2 + .1 * k, -.55 + k * 1.15), v3(0, 4, 0), 16);
      say(A.w1a, t, -1, 2.15, pick(-.02, .56), pick(.74, .42), 60, pick(.6, .27)); say(A.w1b, t, .6, 2.15, pick(-.02, .58), pick(.49, .02), 60, pick(.82, .36)); say(A.w2, t, 3.0, 9, pick(0, .5), pick(.62, .15), pick(34, 30), pick(.82, .4));
    } else {
      look(lerp(pick(8, 11), pick(3.5, 6), E.outCubic(inv(0, 4, T))), lerp(8.5, 6.8, E.outCubic(inv(0, 4, T))), pick(43, 34) - T * .7, pick(0, 3.6), pick(6.3, 5.4), 0, pick(34, 36)); light('dusk', v3(-.55, .3, .6), v3(0, 5, 0), 17);
      const land = 22.95, y = drop(t, land, .42) * 13, sq = bump(t, land, .22); A.mas.visible = true; A.mas.position.set(0, PH + A.mas.base * (1 - sq) + y - .03, 0); A.mas.scale.set(1 + sq * .7, 1 - sq, 1 + sq * .7); A.mas.rotation.y = .1 + .12 * Math.sin(T * 1.6); const wk = Math.sin(Math.PI * inv(24.3, 24.52, t)); A.mas.eyes.forEach((e, i) => e.scale.y = i ? 1 - .88 * wk : 1);
      say(A.we, t, 23.35, 99, pick(0, .5), pick(.72, .42), pick(46, 30), pick(.6, .4)); say(A.wg, t, 23.95, 99, pick(0, .5), pick(-.55, -.12), pick(26, 30), pick(.66, .36)); say(A.ws, t, 24.2, 99, pick(0, .5), pick(-.64, -.29), pick(26, 30), pick(.56, .3));
    }
  } else if (t < 8.4) {
    at('floors'); const T = t - 4.8; light('violet', v3(-.55, .62, .62), v3(0, 3, 2), 13); look(lerp(-8, 9, eio(t, 4.8, 8.6)), lerp(6.4, 8.4, eio(t, 6.4, 7.4)), pick(31, 25), pick(0, -3.6), pick(5.6, 4.2), 1.2, pick(33, 37));
    A.rows.forEach((s, i) => { const t0 = i < 3 ? 5.1 + i * .3 : 6.6 + (i - 3) * .3, u = sp(t, t0, 210, 17), z0 = PT / 2 + .02; let z = z0 + u * s.D, y = s.hy, x = 0, sc = Math.max(.001, u); if (i >= 3) { const f = E.inOutCubic(inv(t0 + .24, t0 + .72, t)), l = clamp(f), side = i === 3 ? -1 : 1; x = side * pick(2.05, 2.7) * l; y = lerp(s.hy, s.h / 2 + .02, l * l * l) + Math.sin(l * Math.PI) * .8; z += l * pick(4.2, 1.6) + (i === 4 ? l * 0 : 0); if (V) { x = (i === 3 ? .55 : 1.35) * l; z = lerp(z, PT / 2 + s.D + (i === 3 ? 5.6 : 1.5), l); } } s.position.set(x, y, z); s.scale.z = sc * s.D; s.visible = t > t0 - .02; });
    say(A.fw1, t, 5.0, V ? 6.45 : 9, pick(0, -.5), pick(.74, .45), pick(40, 36), pick(.74, .42)); say(A.fw2, t, 6.7, 9, pick(0, -.5), pick(.74, -.2), pick(40, 30), pick(.7, .36));
  } else if (t < 11.4) {
    at('stitch'); const T = t - 8.4; light('coral', v3(-.55, .8, .55), v3(0, 2, 0), 9); look(lerp(4.6, 1.2, T / 3), 5.4, pick(23, 16), pick(.1, -2.6), pick(3.9, 2.9), 0, pick(34, 36));
    const lift = track(t, [[0, 0], [10.5, 1.5], [11.0, .9]], 120, 13), tw = track(t, [[0, 0], [10.5, .16], [11, -.06]], 90, 10), r = v => v; const b0 = 1.32, h1 = 9.0, h2 = 9.6, h3 = 10.2;
    const put = (m, x, y, f, rz) => { m.position.set(x, y + f * 9 + lift, .75); m.rotation.z = rz * f + tw * .35; m.visible = f < .999 || t > 8.4; };
    put(A.sF, -1.4, b0 + bump(t, h1, .1), drop(t, h1), .3); put(A.sT, .1, 2.64 + .53 + bump(t, h2, .12), drop(t, h2), -.25); put(A.sB, 1.6, 2.64 + 1.04 + .42 + bump(t, h3, .1), drop(t, h3), .3); A.sK.visible = false;
    say(A.sw, t, 8.5, 99, pick(0, -.58), pick(.7, .4), pick(34, 30), pick(.78, .36));
  } else if (t < 15) {
    at('city'); const T = t - 11.4, an = lerp(-1.2, 1.15, eio(T, .1, 3.7)); light('gold', v3(Math.sin(an) * 1.1, .66 - .2 * an * an, .5), v3(0, 0, 0), 9); look(lerp(-7, 4.5, T / 3.6), pick(12.5, 9.5), pick(15.5, 12), pick(0, -2.6), pick(1.2, .6), pick(-.6, 0), pick(35, 40));
    A.bld.forEach(s => { const t0 = 11.7 + s.i * .3, u = sp(t, t0, 170, 13); s.scale.z = .02 + Math.max(0, u) * s.H0; s.position.y = PT + .03 + s.scale.z; }); say(A.cw, t, 11.5, 99, pick(0, -.5), pick(.76, .42), 11, pick(.84, .44));
  } else if (t < 18.6) {
    at('night'); const T = t - 15; light('night', v3(-.5, .5, .7), v3(0, 6, 0), 14); look(lerp(6.5, 2.2, E.outCubic(T / 3.6)), lerp(1.6, 4.2, T / 3.6), pick(24, 21), pick(.1, -4.2), pick(8.6, 7.6), 0, pick(38, 42)); post.bloom = .42;
    A.win.forEach((s, i) => { const o = i ? eio(t, 16.8 + (i - 1) * .3, 16.88 + (i - 1) * .3) : 0; s.face.material.emissiveIntensity = lerp(i ? .6 : .95, .012, o); s.face.material.color.setScalar(lerp(1, .08, o)); s.l.intensity = 9 * (1 - o); }); say(A.nw, t, 15.15, 99, pick(0, -.5), pick(.74, .36), pick(16, 15), pick(.84, .44));
  } else {
    at('bridge'); const T = t - 18.6, cut = 20.85; light('night', v3(-.5, .7, .5), v3(0, 4, 4), 14); hemi.intensity = 1.1; sun.intensity = 2.4; look(lerp(17, 14, T / 3.6), lerp(12.5, 11, T / 3.6), pick(29, 22), pick(.5, -4.5), pick(4.0, 3.6), pick(6.6, 5), pick(40, 42)); post.bloom = .42;
    const pr = Math.sin(Math.PI * inv(18.95, 19.15, t)), q = A.bq; A.btn.position.z = PT / 2 + .2 - pr * .17; const yb = A.seg[0].y0, zEnd = A.seg[8].z0 + 1.9;
    A.seg.forEach((s, i) => { const u = sp(t, 19.05 + i * .055, 300, 20), f = Math.max(0, t - cut - (8 - i) * .035 - .02); s.position.set(q.x, yb - f * f * 22, s.z0); s.rotation.set(f * (i % 2 ? 3 : -2.4), 0, f * (i % 3 - 1) * 2); s.scale.setScalar(Math.max(.001, u)); s.visible = t > 19.03 + i * .055 && s.position.y > -.5; });
    A.isl.position.set(0, yb - .62, zEnd); const sl = eio(t, 19.5, 20.15), bk = eio(t, cut - .32, cut + .02); A.bf.position.set(q.x, yb + .1 + .76 + Math.sin((sl - bk) * Math.PI) * .25, lerp(PT / 2 + 1.0, zEnd - .1, sl * (1 - bk)) - bk * .0); A.bf.rotation.y = .35 * (sl - bk); A.bf.visible = t > 19.3; if (t > cut) { const f = E.outCubic(inv(cut, cut + .35, t)); A.bf.position.y += f * 1.4; A.bf.position.z = lerp(PT / 2 + 1.0, PT / 2 + .6, f); }
    say(A.bw1, t, 18.75, 20.5, pick(0, -.5), pick(.79, .4), pick(14, 30), pick(.7, .42)); say(A.bw2, t, 20.7, 99, pick(0, -.5), pick(.79, .4), pick(14, 30), pick(.6, .36));
  }
  R.render(S, cam); finish(t, post);
}
// lens: bloom, vignette, a little grain
const BL = document.createElement('canvas'); BL.width = W >> 2; BL.height = H >> 2; const bg = BL.getContext('2d'); const GR = document.createElement('canvas'); GR.width = GR.height = 256; { const q = GR.getContext('2d'), d = q.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 128 + (hash(i, 77) - .5) * 120; d.data.set([v, v, v, 255], i * 4); } q.putImageData(d, 0, 0); }
function finish(t, { bloom }) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(R.domElement, 0, 0, W, H);
  bg.globalCompositeOperation = 'source-over'; bg.filter = 'blur(16px)'; bg.drawImage(cv, 0, 0, BL.width, BL.height); bg.filter = 'none'; bg.globalCompositeOperation = 'multiply'; bg.drawImage(BL, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = bloom; g.drawImage(BL, 0, 0, W, H);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; const G = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .5, W / 2, H / 2, Math.hypot(W, H) * .56); G.addColorStop(0, 'rgba(255,255,255,1)'); G.addColorStop(1, 'rgba(182,166,198,1)'); g.fillStyle = G; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .055; const f = Math.round(t * 30), ox = hash(f, 1) * 256 | 0, oy = hash(f, 2) * 256 | 0; for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) g.drawImage(GR, x, y); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}
window.renderFrame = i => draw(i / FPS);
(async () => { await document.fonts.load('800 100px Bri'); await Promise.all([...NAMES, 'r-q4', 'r-mkt', 'r-dev', 'r-client', 'r-brand', 'c-budget', 'b-thread', 'b-join', 'b-kick', 'screen-calendar', 'screen-share', 'ev1', 'ev2', 'ev3', 'p-fin', 'p-qa', 'p-pub', 't1', 't2', 't3', 't4', 'getlink'].map(loadT)); bakeEnv(); build(); window.ready = true; })().catch(e => console.error(e.stack));
