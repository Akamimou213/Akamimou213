import React, { useMemo } from "react";
import * as THREE from "three";
import { useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { LoopSubdivision } from "three-subdivide";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Easing, interpolate, spring, staticFile } from "remotion";

// ---------- brand
export const INK = "#0F1011", VIOLET = "#5950FF", INDIGO = "#433CC5", LAV = "#BEBBFF", MIST = "#E4E3FF";
export const MARK = "M13.8633 0C18.4888 0 21.014 2.05739 24.458 5.33105C24.458 5.33105 25.7258 6.48589 27.8027 5.70996C32.5213 4.32415 39.9138 2.19138 44.8301 2.7998C50.935 3.55539 52.4044 6.61606 53.458 8.44434C54.388 10.1023 55.495 12.434 55.9043 16.499C58.9614 18.9485 60.9998 22.8579 61 26.9658C61 32.421 58.1729 36.9157 53.502 38.9053C52.4539 45.1003 46.6739 50 40.2598 50C37.2483 49.9999 34.4489 48.8621 32.2471 47.1182C30.0451 48.8621 27.3007 50 24.2891 50C18.8357 50 14.5128 46.471 12.5928 41.6426C5.74724 41.1491 0 35.4875 0 28.4268C0 24.5799 1.07267 21.8533 3.63965 19.4141C3.26953 16.6819 3.20157 10.9754 3.76758 8.83301C4.48649 3.83702 8.73243 0 13.8633 0Z";
export const EYES = [32.18, 43.56];
export const ease = Easing.bezier(0.16, 1, 0.3, 1), inout = Easing.bezier(0.65, 0, 0.35, 1);
export const at = (f: number, a: number, b: number, from = 0, to = 1, e: (n: number) => number = ease) => interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const pop = (f: number, t0: number, damping = 12, stiffness = 170) => spring({ frame: f - t0, fps: 30, config: { damping, stiffness, mass: 0.7 } });

// ---------- 3D helpers
export const StudioLight: React.FC = () => {
  const { gl, scene } = useThree();
  useMemo(() => { const p = new THREE.PMREMGenerator(gl); scene.environment = p.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.62; }, [gl, scene]);
  return (<>
    <directionalLight position={[-2.5, 4, 5]} intensity={2.4} color="#ffffff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-2} shadow-camera-right={2} shadow-camera-top={2} shadow-camera-bottom={-2} shadow-bias={-0.0006} shadow-normalBias={0.01} />
    <directionalLight position={[4, 1, -3]} intensity={3.2} color="#8f88ff" />
    <directionalLight position={[-4, -1, -2]} intensity={2} color="#bebbff" />
  </>);
};
export const rounded = (w: number, h: number, r: number) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s; };
const uvBox = (g: THREE.BufferGeometry, w: number, h: number) => { const p = g.attributes.position, u = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
export const useTex = (src: string) => { const t = useLoader(THREE.TextureLoader, src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };

// a phone in decimetres: 0.715 x 1.5. The screen is the app's own picture
export const PW = 0.715, PH = 1.55;
export const Phone: React.FC<{ screen: string; next?: string; mix?: number }> = ({ screen, next, mix = 0 }) => {
  const a = useTex(staticFile(screen)), b = useTex(staticFile(next ?? screen));
  const g = useMemo(() => {
    const body = new THREE.ExtrudeGeometry(rounded(PW - 0.02, PH - 0.02, 0.115), { depth: 0.055, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.012, bevelSegments: 8, curveSegments: 32 }); body.translate(0, 0, -0.0275);
    const sw = PW - 0.036, sh = PH - 0.036; return { body, bezel: new THREE.ShapeGeometry(rounded(PW - 0.012, PH - 0.012, 0.114), 32), scr: uvBox(new THREE.ShapeGeometry(rounded(sw, sh, 0.1), 32), sw, sh) };
  }, []);
  return (<group>
    <mesh geometry={g.body} castShadow receiveShadow><meshPhysicalMaterial color="#cfccea" metalness={1} roughness={0.22} /></mesh>
    <mesh geometry={g.bezel} position={[0, 0, 0.0405]}><meshPhysicalMaterial color="#08070f" roughness={0.15} clearcoat={1} /></mesh>
    <mesh geometry={g.scr} position={[0, 0, 0.0412]}><meshBasicMaterial map={a} toneMapped={false} /></mesh>
    {next ? <mesh geometry={g.scr} position={[0, 0, 0.0414]}><meshBasicMaterial map={b} transparent opacity={mix} toneMapped={false} /></mesh> : null}
    <mesh geometry={g.scr} position={[0, 0, 0.0418]}><meshPhysicalMaterial color="#000" transparent opacity={0.05} roughness={0.05} clearcoat={1} /></mesh>
  </group>);
};

// ---------- hands: rigged, MIT licence (public/hands/LICENSE.txt). Joints come flat, so we chain them, then bend
const CH = { thumb: ["thumb-metacarpal", "thumb-phalanx-proximal", "thumb-phalanx-distal", "thumb-tip"], ...Object.fromEntries(["index", "middle", "ring", "pinky"].map((n) => [n, ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"].map((p) => `${n}-finger-${p}`)])) } as Record<string, string[]>;
export type Bend = Record<string, [number, number, number][]>;                  // per finger: rotations (x, y, z) of each joint after the first
export const Hand: React.FC<{ side: "left" | "right"; bend: Bend; skin: string }> = ({ side, bend, skin }) => {
  const gltf = useLoader(GLTFLoader, staticFile(`hands/${side}.glb`));
  const key = JSON.stringify(bend);
  const obj = useMemo(() => {
    const o = cloneSkinned(gltf.scene); o.updateMatrixWorld(true); const B = (n: string) => o.getObjectByName(n) as THREE.Object3D, wrist = B("wrist");
    for (const f in CH) { let p = wrist; for (const n of CH[f]) { p.attach(B(n)); p = B(n); } }
    o.updateMatrixWorld(true);
    const mir = side === "left" ? 1 : -1;
    // bend around world axes at each joint: x = towards the palm's thumb side, z = curl into the palm
    for (const f in bend) bend[f].forEach((r, i) => { const n = CH[f][i]; if (!n) return; const j = B(n), pq = new THREE.Quaternion(); j.parent!.getWorldQuaternion(pq); const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1] * mir, r[2] * mir)); j.quaternion.premultiply(pq.clone().invert().multiply(q).multiply(pq)); o.updateMatrixWorld(true); });
    // freeze the pose, then smooth the low-poly model twice
    let geo = new THREE.BufferGeometry(); o.traverse((m) => { const k = m as THREE.SkinnedMesh; if (!k.isSkinnedMesh) return; k.skeleton.update(); const p = k.geometry.attributes.position, out = new Float32Array(p.count * 3), v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); k.applyBoneTransform(i, v); v.applyMatrix4(k.matrixWorld); v.toArray(out, i * 3); } geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(out, 3)); geo.setIndex(k.geometry.index); });
    geo = LoopSubdivision.modify(mergeVertices(geo, 1e-5), 2, { split: false, preserveEdges: false, flatOnly: false }); geo = mergeVertices(geo, 1e-6); geo.computeVertexNormals(); return geo;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltf, key, side]);
  const s = side === "left" ? -1 : 1;
  // the sleeve of the founder's grey hoodie
  const sleeve = useMemo(() => { const P: [number, number][] = [[0.027, 0], [0.034, 0.004], [0.036, 0.014], [0.034, 0.026], [0.037, 0.034], [0.043, 0.06], [0.05, 0.12], [0.06, 0.3]]; return new THREE.LatheGeometry(new THREE.SplineCurve(P.map((p) => new THREE.Vector2(...p))).getPoints(60), 64); }, []);
  return (<group><mesh geometry={obj} castShadow receiveShadow><meshPhysicalMaterial color={skin} roughness={0.5} sheen={1} sheenColor="#ffb39f" sheenRoughness={0.5} clearcoat={0.15} clearcoatRoughness={0.45} /></mesh><group position={[s * 0.037, 0.047, 0.008]} scale={[1.0, 1, 1.12]}><mesh geometry={sleeve} castShadow receiveShadow><meshStandardMaterial color="#b9b7c9" roughness={0.95} side={THREE.DoubleSide} /></mesh></group></group>);
};

// ---------- icon tiles from Drumee's own films, and the glass bubble around them
const L = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="-6 -6 36 36" fill="none" stroke="white" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const TILES = {
  files: ["#6A62FF", "#4139C9", L('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>')],
  chat: ["#A45CF0", "#7A2FC8", L('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>')],
  mail: ["#4B8DFF", "#2563EB", L('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>')],
  tasks: ["#33B56B", "#17803F", L('<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>')],
  meet: ["#F0803F", "#C2470F", L('<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>')],
  calendar: ["#8F88FF", "#5950FF", L('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>')],
  share: ["#2FA79B", "#0F766E", L('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>')],
} as const;
export const Tile3D: React.FC<{ kind: keyof typeof TILES }> = ({ kind }) => {
  const [a, b, svg] = TILES[kind], tex = useTex(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
  const g = useMemo(() => { const G = new THREE.ExtrudeGeometry(rounded(0.9, 0.9, 0.24), { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 8, curveSegments: 24 }); G.translate(0, 0, -0.06); const p = G.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(a), B = new THREE.Color(b), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { C.lerpColors(B, A, p.getY(i) + 0.5); C.toArray(c, i * 3); } G.setAttribute("color", new THREE.BufferAttribute(c, 3)); return G; }, [a, b]);
  return (<group><mesh geometry={g}><meshPhysicalMaterial vertexColors roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} /></mesh><mesh position={[0, 0, 0.125]}><planeGeometry args={[0.86, 0.86]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh></group>);
};
const bubbleMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 1 } }, vertexShader: "varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}", fragmentShader: `varying vec3 n,v;uniform float o;void main(){vec3 N=normalize(n);float f=pow(1.-max(dot(N,v),0.),2.6);vec3 rim=mix(vec3(.80,.78,1.),vec3(1.),smoothstep(.3,1.,f));float s1=pow(max(dot(reflect(-normalize(vec3(-.5,.8,.7)),N),v),0.),70.);float s2=pow(max(dot(reflect(-normalize(vec3(.7,-.6,.5)),N),v),0.),24.)*.35;float band=smoothstep(.55,.62,N.y)*smoothstep(.86,.7,N.y)*smoothstep(-.7,-.1,-N.x)*.22;float a=f*.85+s1*.95+s2+band+.05;gl_FragColor=vec4(rim+s1,clamp(a,0.,1.)*o);}` });
export const Bubble: React.FC<{ children?: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => { const m = useMemo(bubbleMat, []); m.uniforms.o.value = opacity; return (<group>{children}<mesh material={m} renderOrder={5}><sphereGeometry args={[1, 64, 48]} /></mesh></group>); };

// ---------- the mascot, solid: white outline, indigo body, white eyes. open = 0..1
export const Mascot3D: React.FC<{ open?: number }> = ({ open = 1 }) => {
  const g = useMemo(() => { const sh = SVGLoader.createShapes(new SVGLoader().parse(`<svg><path d="${MARK}"/></svg>`).paths[0])[0], mk = (d: number, bt: number, bs: number, off: number) => { const G = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: off, bevelSegments: 12, curveSegments: 24 }); G.translate(-30.5, -25, -d / 2); G.scale(1 / 61, -1 / 61, 1 / 61); G.computeVertexNormals(); return G; }; return { out: mk(7, 3, 5, 1), body: mk(12, 5, 3, -3) }; }, []);
  return (<group><mesh geometry={g.out}><meshPhysicalMaterial color="#fff" roughness={0.3} clearcoat={1} emissive="#fff" emissiveIntensity={0.25} side={THREE.DoubleSide} /></mesh><mesh geometry={g.body}><meshPhysicalMaterial color="#4B43E6" roughness={0.2} clearcoat={1} emissive="#433CC5" emissiveIntensity={0.25} side={THREE.DoubleSide} /></mesh>
    {EYES.map((x) => (<mesh key={x} position={[((x - 30.5) / 61) * 0.95, 0.055, 0.19]} scale={[1, Math.max(0.1, open), 0.4]}><capsuleGeometry args={[0.062, 0.11, 8, 24]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh>))}</group>);
};
