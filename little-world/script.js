/* ===== EDIT: memories (3) and zone names (5) ===== */
const MEMORIES = [
  { x: -12, z: 6,  text: 'Every road led me to you' },
  { x: 12,  z: 3,  text: 'You are my favorite coincidence' },
  { x: 0,   z: -3, text: 'Home is wherever you are' },
];
const ZONES = [['The Grand Museum', 0, -2.2], ['The Fountain Plaza', 0, 4], ['The Lavender Garden', -11, 6], ['The Meadow Walk', 11, 6], ['The East Wing', 12.5, -2.5]];
/* ================================================= */
const P = { lilac: 0xcdbcf0, deep: 0x8f7bc0, pale: 0xe6def5, cream: 0xf3eefb, green: 0x86a98b, dgreen: 0x5f8468, gold: 0xd9bb6c };
const $ = s => document.querySelector(s);
const mobile = matchMedia('(pointer:coarse)').matches;
const rr = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe2daf2, 50, 110);
const cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 250);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
$('#stage').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff6ff, 0xa9b8d8, 0.95));
const sun = new THREE.DirectionalLight(0xfff0e0, 0.85);
sun.position.set(-14, 26, 14); sun.castShadow = true; sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 80 });
scene.add(sun);

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92, ...o });
const G = c => M(c, { emissive: c, emissiveIntensity: 0.9 });
let T = scene;
function add(geo, mat, x, y, z, sh = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = sh; T.add(m); return m; }
const box = (w, h, d, c, x, y, z) => add(new THREE.BoxGeometry(w, h, d), typeof c === 'object' ? c : M(c), x, y + h / 2, z);
const sph = (r, c, x, y, z) => add(new THREE.SphereGeometry(r, 14, 10), typeof c === 'object' ? c : M(c), x, y, z);
const half = (r, c, x, y, z) => add(new THREE.SphereGeometry(r, 28, 14, 0, 6.283, 0, 1.5708), M(c), x, y, z);
const cyl = (r, h, c, x, y, z, r2 = r) => add(new THREE.CylinderGeometry(r, r2, h, 20), typeof c === 'object' ? c : M(c), x, y + h / 2, z);
const hit = [], solids = [];
const solid = (x, z, w, d, h, c) => { box(w, h, d, c, x, 0, z); solids.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]); };

/* ---------- floating island ---------- */
const ISL = [-20, -14, 20, 18];
const inside = (x, z) => x > ISL[0] + .5 && x < ISL[2] - .5 && z > ISL[1] + .5 && z < ISL[3] - .5;
box(40, .5, 32, P.pale, 0, -.5, 2);
box(39.6, 1.2, 31.6, P.deep, 0, -1.7, 2);
const rock = add(new THREE.ConeGeometry(25, 17, 6), new THREE.MeshStandardMaterial({ color: 0x9a86b8, roughness: 1, flatShading: true }), 0, -10.4, 2);
rock.rotation.x = Math.PI; rock.rotation.y = .5;
box(7, .06, 20, P.cream, 0, 0, 8);                       // main path
[-1, 1].forEach(s => { box(15, .1, 17.5, P.green, s * 11, 0, 8.2); box(15, .1, 2.6, P.green, s * 11, 0, -2.4); });
cyl(2.1, .25, P.cream, 0, 0, .6); cyl(1.7, .3, P.dgreen, 0, 0, .6);
[-1, 1].forEach(s => { solid(s * 10, -.3, 6, .8, .9, P.dgreen); solid(s * 15, 11, .8, 5, .8, P.dgreen); solid(s * 9, 13.5, 2.6, .7, .5, P.deep); });

/* ---------- fountain ---------- */
cyl(1.5, .45, P.lilac, 0, 0, .6); cyl(1.25, .5, G(0xc4e8d6), 0, 0, .6);
cyl(.2, 1.5, P.cream, 0, .4, .6); cyl(.8, .25, P.lilac, 0, 1.3, .6, .5); sph(.18, G(P.gold), 0, 1.8, .6);
hit.push([0, .6, 1.6]);

/* ---------- the museum ---------- */
const MZ = -7.95;
solid(0, MZ, 14, 7.1, 6, P.lilac);
[-1, 1].forEach(s => {
  solid(s * 11, MZ, 8, 6.6, 4, P.lilac);
  box(8.5, .35, 7.1, P.green, s * 11, 4, MZ);
  [-1, 1].forEach(t => { box(1, 2, .12, G(0xfff0c9), s * 11 + t * 2, 1, -4.6); box(.9, .5, .12, G(0xfff0c9), s * 11 + t * 2, 3.1, -4.6); });
});
[0, 1, 2].forEach(i => box(16 - i * 1.4, .12 * (i + 1), 1.8 - i * .6, P.cream, 0, 0, -4.4 + (1.8 - i * .6) / 2));
const entry = box(2.8, 3.8, .14, G(0xffe7b0), 0, .36, -4.42);
[-1, 1].forEach(s => { box(1, 3.4, .12, G(0xfff0c9), s * 4.6, 1, -4.44); box(1, 3.4, .12, G(0xfff0c9), s * 6.2, 1, -4.44); });
[-7, -5.4, -3.8, 3.8, 5.4, 7].forEach(x => { cyl(.38, 5.6, P.cream, x, .36, -3.9); cyl(.5, .3, P.cream, x, .36, -3.9); cyl(.5, .3, P.cream, x, 5.66, -3.9); hit.push([x, -3.9, .5]); });
box(16.4, .6, 1.8, P.cream, 0, 5.96, -3.8);
const ped = add(new THREE.CylinderGeometry(1, 1, 1, 3), M(P.cream), 0, 6.56 + 1.05, -3.8); ped.rotation.x = -Math.PI / 2; ped.scale.set(16.4 / 1.732, 1.8, 1.2);
ped.position.y = 6.56 + .5 * ped.scale.z;
const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
const cx = cv.getContext('2d'); cx.fillStyle = '#6b55a8'; cx.fillRect(0, 0, 512, 64); cx.fillStyle = '#f1eaff'; cx.font = '30px Georgia'; cx.textAlign = 'center'; cx.letterSpacing = '5px'; cx.fillText('OUR LITTLE MUSEUM', 256, 43);
const sign = add(new THREE.PlaneGeometry(6, .75), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) }), 0, 6.26, -2.88, false);
cyl(3.4, 1.6, P.cream, 0, 6, MZ); half(3.5, P.green, 0, 7.6, MZ); cyl(.12, 1.2, P.gold, 0, 11, MZ); sph(.3, G(P.gold), 0, 12.3, MZ);
solids.push([-15, -11.5, 15, -4.4]);
const gh = (x, z) => cur !== OUT || Math.abs(x) > 8 ? 0 : z < -3.8 ? .36 : z < -3.2 ? .24 : z < -2.6 ? .12 : 0;

/* ---------- decor: trees, lamps, flowers ---------- */
const rock0 = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function tree(x, z, k = 1) {
  cyl(.14 * k, 1.2 * k, 0xa38bb8, x, 0, z);
  const c = pick([P.green, P.dgreen, 0x7a9f80]);
  sph(.95 * k, c, x, 1.9 * k, z).scale.y = 1.1; hit.push([x, z, .45]);
}
function cypress(x, z) { add(new THREE.ConeGeometry(.7, 3.4, 12), M(P.dgreen), x, 1.7, z); hit.push([x, z, .5]); }
function lamp(x, z) { cyl(.06, 2, P.deep, x, 0, z); sph(.2, G(0xfff0c9), x, 2.15, z); }
for (let x = -17; x <= 17; x += 4.2) { tree(x, -12.6); }
[[-17, 3], [-17, 9], [-17, 15], [17, 3], [17, 9], [17, 15], [-7, 15.5], [7, 15.5], [-13, 11], [13, 11], [-8, 1], [8, 1]].forEach(([x, z]) => tree(x, z, rr(.9, 1.2)));
[-1, 1].forEach(s => [2.5, 6.5].forEach(z => cypress(s * 4.6, z)));
[-1, 1].forEach(s => [3, 7, 11, 15].forEach(z => lamp(s * 3.6, z)));
const FL = [0xb59be8, 0xd8c6f5, 0xf3c6dc, 0xfff4c4, 0xffffff];
for (let i = 0; i < 90; i++) { const sd = i % 2 ? 1 : -1; const x = sd * (5 + rock0() * 12.5), z = 2 + rock0() * 13; if (Math.hypot(x, z - .6) > 2.2) sph(.11, pick(FL), x, .2, z, false); }

/* ---------- people ---------- */
function person(shirt, hat, skin, pack, brim = .34) {
  const g = new THREE.Group(), p = (geo, c, x, y, z) => { const o = new THREE.Mesh(geo, M(c)); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  p(new THREE.CylinderGeometry(.2, .25, .55, 12), shirt, 0, .62, 0);
  p(new THREE.SphereGeometry(.19, 14, 10), skin, 0, 1.05, 0);
  p(new THREE.CylinderGeometry(brim, brim, .03, 16), hat, 0, 1.2, 0); p(new THREE.CylinderGeometry(.17, .17, .12, 14), hat, 0, 1.26, 0);
  if (pack) p(new THREE.BoxGeometry(.3, .36, .14), pack, 0, .7, -.22);
  const legs = [-.09, .09].map(x => { const l = p(new THREE.BoxGeometry(.1, .34, .11), 0x5a4b7a, x, .36, 0); l.geometry.translate(0, -.17, 0); return l; });
  g.scale.setScalar(1.35); scene.add(g); return { g, legs };
}
/* ---------- koala + porcupine (same size, chibi) ---------- */
const UPV = new THREE.Vector3(0, 1, 0), S_ = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);
function blob(g, geo, c, x, y, z, sc) { const o = new THREE.Mesh(geo, M(c)); o.position.set(x, y, z); if (sc) o.scale.set(...sc); o.castShadow = true; g.add(o); return o; }
function eyes(g, y, z, dx) { [-1, 1].forEach(s => { blob(g, S_(.06, 10, 8), 0x2b2438, s * dx, y, z); blob(g, S_(.022, 6, 6), 0xffffff, s * dx + .02, y + .03, z + .052); blob(g, S_(.07, 10, 8), 0xf7a3c0, s * (dx + .12), y - .1, z - .03, [1, .65, .35]); }); }
function koala() {
  const g = new THREE.Group(), GR = 0xa7a3b8;
  blob(g, S_(.25, 18, 14), GR, 0, .3, 0, [1.05, 1, .95]); blob(g, S_(.16), 0xf4f0fa, 0, .28, .17, [1, 1.1, .5]);
  blob(g, S_(.37, 24, 18), GR, 0, .76, 0, [1.12, .98, 1]);
  [-1, 1].forEach(s => { blob(g, S_(.2, 16, 12), GR, s * .4, 1.0, -.02); blob(g, S_(.12), 0xf6b8d0, s * .4, 1.0, .08, [1, 1, .4]); });
  eyes(g, .8, .33, .16);
  blob(g, S_(.1, 12, 10), 0x33293f, 0, .74, .36, [1.1, 1.3, .8]); blob(g, S_(.025, 6, 6), 0xffffff, .03, .79, .43);
  blob(g, S_(.075), GR, -.27, .27, .05);
  const legs = [-.12, .12].map(x => { const l = blob(g, new THREE.CylinderGeometry(.09, .1, .16, 10), GR, x, .16, .02); l.geometry.translate(0, -.08, 0); return l; });
  g.scale.setScalar(1.3); scene.add(g); return { g, legs };
}
function porcupine() {
  const g = new THREE.Group(), BR = 0x8a6650;
  blob(g, S_(.3, 18, 14), BR, 0, .32, -.04, [1.05, .95, 1.1]);
  for (let i = 0; i < 30; i++) { const d = new THREE.Vector3(Math.random() * 2 - 1, .25 + Math.random() * .8, -(.05 + Math.random() * .95)).normalize();
    const sp = blob(g, new THREE.ConeGeometry(.05, .36, 6), i % 3 ? 0x7d5fa0 : 0xc6b2ec, d.x * .27, .32 + d.y * .24, -.04 + d.z * .3); sp.quaternion.setFromUnitVectors(UPV, d); }
  blob(g, S_(.3, 20, 16), 0xf6e3cf, 0, .66, .1, [1.1, .95, 1]);
  [-1, 1].forEach(s => blob(g, S_(.1), BR, s * .27, .9, .03, [1, 1, .6]));
  eyes(g, .7, .35, .13); blob(g, S_(.055, 10, 8), 0x2b2438, 0, .63, .4, [1.2, .9, 1]);
  blob(g, S_(.08), 0x7a5640, .3, .28, .08);
  const legs = [-.12, .12].map(x => { const l = blob(g, new THREE.CylinderGeometry(.07, .08, .14, 8), 0x6e4e3c, x, .14, .08); l.geometry.translate(0, -.07, 0); return l; });
  g.scale.setScalar(1.5); scene.add(g); return { g, legs };
}
const pl = koala(), me = pl.g; me.position.set(0, 0, 4.5);
const pork = porcupine(); pork.g.position.set(1.15, 0, 4.5);
const armK = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 8), M(0xa7a3b8)), armP = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 8), M(0x8a6650)), hand = new THREE.Mesh(S_(.085), M(0xf6e3cf));
const hs = new THREE.Shape(); hs.moveTo(0, -.12); hs.bezierCurveTo(-.3, .1, -.12, .28, 0, .1); hs.bezierCurveTo(.12, .28, .3, .1, 0, -.12);
const heart = new THREE.Mesh(new THREE.ShapeGeometry(hs), new THREE.MeshBasicMaterial({ color: 0xf7a3c0, side: THREE.DoubleSide }));
scene.add(armK, armP, hand, heart);
function limb(m, a, b) { const d = b.clone().sub(a), l = d.length() || .01; m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(UPV, d.normalize()); }
function follow(dt, t) {
  const ry = me.rotation.y, side = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry)), pp = pork.g.position, ox = pp.x, oz = pp.z;
  const d = me.position.clone().addScaledVector(side, 1.15).sub(pp); d.y = 0;
  if (d.length() > 5) pp.add(d); else pp.addScaledVector(d, Math.min(1, 7 * dt));
  [pp.x, pp.z] = resolve(pp.x, pp.z);
  const mv = Math.hypot(pp.x - ox, pp.z - oz) / Math.max(dt, .001) > .3;
  let r = pork.g.rotation.y; r += Math.atan2(Math.sin(ry - r), Math.cos(ry - r)) * Math.min(1, 8 * dt); pork.g.rotation.y = r;
  pp.y = gh(pp.x, pp.z) + (mv ? Math.abs(Math.sin(t * 11 + 1)) * .05 : 0); swing(pork, t * 11, mv);
  const shK = me.position.clone().addScaledVector(side, .35).add(new THREE.Vector3(0, .42, 0)), shP = pp.clone().addScaledVector(side, -.42).add(new THREE.Vector3(0, .48, 0));
  const mid = shK.clone().add(shP).multiplyScalar(.5); mid.y -= .08;
  limb(armK, shK, mid); limb(armP, shP, mid); hand.position.copy(mid);
  heart.position.copy(mid).add(new THREE.Vector3(0, .85 + Math.sin(t * 3) * .06, 0)); heart.quaternion.copy(cam.quaternion); heart.scale.setScalar(.9 + Math.sin(t * 4) * .1);
}
const ring = add(new THREE.RingGeometry(.5, .62, 32), new THREE.MeshBasicMaterial({ color: 0xffe7b0, transparent: true, opacity: .8 }), 0, .05, 0, false);
ring.rotation.x = -Math.PI / 2; me.add(ring); ring.scale.setScalar(.8);
const SH = [0xf4b8d0, 0xa8d5ba, 0xffffff, 0xf8d9a0, 0xb8a6ee, 0x9fc5e8], HT = [0xf0d9a0, 0xffffff, 0xc9a9e8, 0x86a98b], SK = [0xf6dcc4, 0xe8b894, 0xc98d62, 0x8d5a3a], PK = [0xe58f8f, 0x7fa3d8, 0x86a98b, 0xd9bb6c, null];
const npcs = Array.from({ length: 14 }, () => {
  const n = person(pick(SH), pick(HT), pick(SK), pick(PK), pick([.34, .34, .2]));
  n.g.position.set(rr(-15, 15), 0, rr(-1, 15)); Object.assign(n, { t: null, wait: rr(0, 3), sp: rr(1.1, 1.9), stuck: 0 }); return n;
});

/* ---------- collisions ---------- */
const OUT = { solids, hit, inside, scene, b: [-19.4, -13.4, 19.4, 17.4] }; let cur = OUT;
function resolve(x, z) {
  for (const [hx, hz, r] of cur.hit) { const dx = x - hx, dz = z - hz, d = Math.hypot(dx, dz) || .01; if (d < r + .3) { x = hx + dx / d * (r + .3); z = hz + dz / d * (r + .3); } }
  for (const [a, b, c, d] of cur.solids) if (x > a - .35 && x < c + .35 && z > b - .35 && z < d + .35) {
    const l = x - a + .35, r = c + .35 - x, t = z - b + .35, u = d + .35 - z, m = Math.min(l, r, t, u);
    if (m === l) x = a - .35; else if (m === r) x = c + .35; else if (m === t) z = b - .35; else z = d + .35;
  }
  return [x, z];
}
function step(g, x, z, sp, dt) {
  let nx = g.position.x + x * sp * dt, nz = g.position.z + z * sp * dt;
  if (!cur.inside(nx, nz)) { if (cur.inside(nx, g.position.z)) nz = g.position.z; else if (cur.inside(g.position.x, nz)) nx = g.position.x; else { nx = g.position.x; nz = g.position.z; } }
  [nx, nz] = resolve(nx, nz);
  const moved = Math.hypot(nx - g.position.x, nz - g.position.z);
  g.position.x = nx; g.position.z = nz; return moved;
}

/* ---------- sky: particles, clouds, floating rocks ---------- */
const N = 160, pp = new Float32Array(N * 3);
for (let i = 0; i < N; i++) { pp[i * 3] = rr(-24, 24); pp[i * 3 + 1] = rr(.5, 10); pp[i * 3 + 2] = rr(-14, 20); }
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xfff0ff, size: .16, transparent: true, opacity: .85 })));
const clouds = Array.from({ length: 9 }, (_, i) => { const c = new THREE.Group(); for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(rr(1.5, 2.6), 12, 10), M(0xffffff, { transparent: true, opacity: .85, roughness: 1 })); s.position.set(k * 1.8, rr(0, .8), rr(-.6, .6)); c.add(s); }
  c.position.set(rr(-45, 45), rr(-9, -4), rr(-25, 30)); scene.add(c); return c; });
const floaters = [[-27, -2, 4], [28, 0, -3], [-24, 1, 16]].map(([x, y, z]) => { const m = add(new THREE.DodecahedronGeometry(2.2), new THREE.MeshStandardMaterial({ color: 0xa996c8, flatShading: true }), x, y, z); const t = add(new THREE.SphereGeometry(1.6, 12, 8, 0, 6.283, 0, 1.57), M(P.green), x, y + 1.7, z); return [m, t, y]; });

/* ---------- memories ---------- */
const found = [false, false, false];
const orbs = MEMORIES.map(m => add(new THREE.OctahedronGeometry(.3), M(0xf3c75c, { emissive: 0xf3b83c, emissiveIntensity: .8 }), m.x, 1.2, m.z));
let capTimer;
function say(t) { $('#msg').textContent = t; $('#cap').style.opacity = 1; clearTimeout(capTimer); capTimer = setTimeout(() => $('#cap').style.opacity = 0, 5000); }
function collect(i) {
  found[i] = true; orbs[i].visible = false;
  $('#cnt').textContent = found.filter(Boolean).length;
  document.querySelectorAll('.dots i')[i].classList.add('on'); $('#nums').children[i].classList.add('got'); say(MEMORIES[i].text);
}

/* ---------- controls ---------- */
let zi = 0;
function zone(i) { zi = i; $('#zone').textContent = ZONES[i][0]; $('#zi').textContent = i + 1; }
$('#map').onclick = () => { if (cur !== OUT) { go(OUT); return; } dest = null; const n = (zi + 1) % 5; me.position.set(ZONES[n][1], 0, ZONES[n][2]); zone(n); };
[...$('#nums').children].forEach((b, i) => b.onclick = () => cur === OUT && me.position.set(MEMORIES[i].x + 1.3, 0, MEMORIES[i].z + 1.3));

/* ===== EDIT: frame titles + text (13 frames) ===== */
const ARTWORKS = [
  ['The Purple Hour', 'A portrait lit by lavender light.'], ['Our Favorite Angle', 'The same little moment, seen from our hearts.'],
  ['The Little Certificate', 'Proof that ordinary days can become keepsakes.'], ['The Quiet Lady', 'One calm look, one unforgettable evening.'], ['The Lavender Dream', 'Dressed for a day that still feels unreal.'],
  ['The Little Milestone', 'A tiny piece of paper with a huge memory.'], ['The Garden Portrait', 'A moment of stillness in the middle of everything.'], ['Two Hearts, One Frame', 'The happiest kind of coincidence.'],
  ['The Dreamer', 'Eyes on tomorrow, smile in the present.'], ['Our Little Universe', 'Two people, one sky, endless stories.'],
  ['Soft Light', 'The kind of smile that changes the whole room.'], ['The Wide Memory', 'One wide view of the world we made together.'], ['The Final Portrait', 'A little pose, a lot of love.'],
];
const IMAGES = {
  0: '../imports/Messenger_creation_03EA96D5-11B0-4D2E-8710-B952A478F174.jpeg',
  1: '../imports/Messenger_creation_07D79382-B96F-4A6B-A201-31C24C7B8FA0.jpeg',
  2: '../imports/Messenger_creation_11FB2A2E-07F9-4446-9CF9-BFAF9EC9E320.jpeg',
  3: '../imports/Messenger_creation_20BD25C2-1A40-4641-89AD-913481771ADC.jpeg',
  4: '../imports/Messenger_creation_3FF9281C-0A9E-44F7-9D28-9AABA9D7F441.jpeg',
  5: '../imports/Messenger_creation_414538BF-AA1D-4717-88CA-5AE91B8189C6.jpeg',
  6: '../imports/Messenger_creation_41A1556C-002F-4AD5-81E8-0A16E23D4C5A.jpeg',
  7: '../imports/Messenger_creation_430EF236-425E-4AF8-9353-48114AE1333E.jpeg',
  8: '../imports/Messenger_creation_5CA78759-6E8F-415A-B70C-54F0B92C5C37.jpeg',
  9: '../imports/Messenger_creation_6D17E922-2434-46F9-B28C-4A9C9D4BC418.jpeg',
  10: '../imports/Messenger_creation_AAE320FF-1B44-4150-9BDA-740AB9D91A1C.jpeg',
  11: '../imports/Messenger_creation_AEE59A64-E217-45CC-93A1-E2FDAFEDC9B9.jpeg',
  12: '../imports/Messenger_creation_C44EAB1E-BAF2-4611-AC2B-B861BDAB12BA.jpeg',
};
const LAYOUT = [
  ['L', -4, 2.4, 3.2, 'port'], ['L', -10, 2.4, 3.2, 'port'], ['L', -15.5, 2.4, 3.2, 'port'], ['L', -21, 2.4, 3.2, 'port'], ['L', -26.5, 2.4, 3.2, 'port'],
  ['R', -4, 2.4, 3.2, 'port'], ['R', -10, 2.4, 3.2, 'port'], ['R', -15.5, 2.4, 3.2, 'port'], ['R', -21, 2.4, 3.2, 'port'], ['R', -26.5, 2.4, 3.2, 'port'],
  ['B', 0, 6.5, 4.875, 'land'], ['B', -9.3, 2.4, 3.2, 'port'], ['B', 9.3, 2.4, 3.2, 'port'],
];
/* ============================================================================================ */

/* ---------- procedural paintings ---------- */
function paint(kind, w, h, sd) {
  const S = 150, cv = document.createElement('canvas'); cv.width = Math.round(w * S); cv.height = Math.round(h * S);
  const c = cv.getContext('2d'), W = cv.width, H = cv.height; let s = sd * 7919 + 13;
  const R = () => (s = (s * 16807) % 2147483647) / 2147483647, pk = a => a[Math.floor(R() * a.length)];
  const lg = (a, b) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  const el = (x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
  const SK = [['#ffd9c0', '#c9b3f0'], ['#bde4d0', '#e6d8ff'], ['#f9c6dd', '#a995e0'], ['#fff0c9', '#b8a4ec']];
  const hills = (n, y0, cols) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(0, H); const ph = R() * 6, am = H * .07, yb = y0 + i * H * .1; for (let x = 0; x <= W; x += 8) c.lineTo(x, yb + Math.sin(x / W * 3 + ph + i) * am); c.lineTo(W, H); c.fill(); } };
  if (kind === 'land' || kind === 'sea') { const p = pk(SK); lg(p[0], p[1]); el(W * (.2 + R() * .6), H * .3, H * .12, H * .12, 'rgba(255,250,230,.9)');
    hills(kind === 'land' ? 4 : 5, kind === 'land' ? H * .5 : H * .58, kind === 'land' ? ['#a9c4ae', '#86a98b', '#6f9478', '#4f7a5c'] : ['#b7a6e8', '#9d8ad8', '#8573c4']); }
  else if (kind === 'moon') { lg('#2a2350', '#6b55a8'); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) c.fillRect(R() * W, R() * H * .6, 2, 2); el(W * .65, H * .32, H * .18, H * .18, '#fff6d8'); hills(3, H * .65, ['#3d3470', '#2b2552', '#1d1a38']); }
  else if (kind === 'port') { const p = pk(SK); lg(p[0], p[1]); for (let i = 0; i < 14; i++) el(R() * W, R() * H, 10 + R() * 30, 10 + R() * 30, 'rgba(255,255,255,.3)');
    el(W / 2, H, W * .38, H * .28, '#4a3a72'); el(W / 2, H * .4, W * .17, H * .17, '#f2d3bd'); c.fillStyle = '#3a2d5c'; c.beginPath(); c.ellipse(W / 2, H * .34, W * .19, H * .15, 0, Math.PI, 0); c.fill(); }
  else if (kind === 'geo') { lg('#f6f1e6', '#e9defa'); for (let i = 0; i < 9; i++) { const r = Math.min(W, H) * (.08 + R() * .18); el(R() * W, R() * H, r, r, pk(['#8f7bc0', '#86a98b', '#f4a8c0', '#d9bb6c', '#cdbcf0'])); } }
  else if (kind === 'epic') { lg('#1a1228', '#5a2e4a'); const g = c.createRadialGradient(W * .3, H * .15, 10, W * .3, H * .15, W * .7); g.addColorStop(0, 'rgba(255,214,150,.9)'); g.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i++) { const x = R() * W, y = H * (.35 + R() * .6), z = H * (.05 + R() * .08), f = pk(['#2b1d35', '#4a2e48', '#6d4a5a', '#8a6a6a']); el(x, y, z * 1.3, z * .55, f); el(x + z, y - z * .4, z * .28, z * .28, f); } }
  else { lg('#f3eefb', '#cdbcf0'); for (let i = 0; i < 14; i++) { c.strokeStyle = pk(['#8f7bc0', '#86a98b', '#f4a8c0', '#d9bb6c', '#3a3057']); c.lineWidth = 4 + R() * 14; c.beginPath(); c.moveTo(R() * W, R() * H); c.bezierCurveTo(R() * W, R() * H, R() * W, R() * H, R() * W, R() * H); c.stroke(); } }
  return new THREE.CanvasTexture(cv);
}

/* ---------- museum interior (its own scene) ---------- */
const IN = new THREE.Scene(); IN.background = new THREE.Color(0x2e2447); IN.fog = new THREE.Fog(0x2e2447, 32, 80);
const ID = { b: [-11.1, -29.1, 11.1, 3.3], solids: [], hit: [], inside: (x, z) => x > -11.2 && x < 11.2 && z > -29.2 && z < 3.4, scene: IN };
const spin = [], artMeshes = [];
T = IN;
IN.add(new THREE.HemisphereLight(0xfff0ff, 0x6b5a90, .9));
const dl = new THREE.DirectionalLight(0xfff0e0, .55); dl.position.set(-8, 22, 10); dl.castShadow = true; dl.shadow.mapSize.set(1024, 1024);
Object.assign(dl.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 60 }); dl.target.position.set(0, 0, -14); IN.add(dl, dl.target);
[-6, -16, -26].forEach(z => { const l = new THREE.PointLight(0xffe2b8, .7, 26); l.position.set(0, 7, z); IN.add(l); });
const ck = document.createElement('canvas'); ck.width = ck.height = 128; const k2 = ck.getContext('2d'); k2.fillStyle = '#efe8fa'; k2.fillRect(0, 0, 128, 128); k2.fillStyle = '#cdbcf0'; k2.fillRect(0, 0, 64, 64); k2.fillRect(64, 64, 64, 64);
const tx = new THREE.CanvasTexture(ck); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(12, 17);
box(24, .4, 34, M(0xffffff, { map: tx, roughness: .35 }), 0, -.4, -13);
box(4.4, .04, 32, 0x6b55a8, 0, 0, -13.2); [-1, 1].forEach(s => box(.15, .05, 32, P.gold, s * 2.3, 0, -13.2));
const WC = 0xe9e0f6, WD = 0xb7a3dd;
box(.6, 10, 34, WC, -12.3, 0, -13); box(.6, 10, 34, WC, 12.3, 0, -13); box(25.2, 10, .6, WC, 0, 0, -30.3);
[-1, 1].forEach(s => { box(.2, 2.2, 34, WD, s * 11.95, 0, -13); box(.9, .5, 34, P.cream, s * 11.8, 9.4, -13); box(10, 1.2, .6, WC, s * 7, 0, 3.7); });
box(24, 2.2, .2, WD, 0, 0, -29.95); box(24, .5, .9, P.cream, 0, 9.4, -29.6); box(3.2, .05, .5, G(0xffe7b0), 0, 0, 3.2);
[-1, 1].forEach(s => [-5, -12, -19, -26].forEach(z => { cyl(.45, 8.6, P.cream, s * 8.6, .3, z); cyl(.62, .3, P.cream, s * 8.6, 0, z); cyl(.62, .3, P.cream, s * 8.6, 8.9, z); ID.hit.push([s * 8.6, z, .5]); }));
[[-4.5, -9], [4.5, -9], [-4.5, -21], [4.5, -21]].forEach(([x, z], i) => { cyl(.7, 1.2, P.cream, x, 0, z); const c = i % 2 ? 0x86a98b : 0xb59be8;
  spin.push(add(new THREE.TorusKnotGeometry(.4, .12, 90, 12), M(c, { emissive: c, emissiveIntensity: .4, metalness: .3 }), x, 1.95, z)); ID.hit.push([x, z, .8]); });
[-8, -17, -25].forEach(z => { const r = add(new THREE.TorusGeometry(1.1, .06, 8, 32), M(P.gold, { metalness: .6 }), 0, 7.6, z); r.rotation.x = Math.PI / 2; for (let k = 0; k < 6; k++) sph(.13, G(0xfff0c9), Math.cos(k * 1.047) * 1.1, 7.6, z + Math.sin(k * 1.047) * 1.1); });
const FRAME = M(0xcaa95c, { metalness: .55, roughness: .28 });
function photoTexture(path) {
  const texture = new THREE.TextureLoader().load(path);
  texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}
LAYOUT.forEach(([wall, u, w, h, kind], i) => {
  const g = new THREE.Group(), yc = Math.max(h / 2 + 1.6, 3.4), ry = wall === 'L' ? Math.PI / 2 : wall === 'R' ? -Math.PI / 2 : 0;
  g.position.set(wall === 'L' ? -11.85 : wall === 'R' ? 11.85 : u, yc, wall === 'B' ? -29.85 : u); g.rotation.y = ry;
  const fr = new THREE.Mesh(new THREE.BoxGeometry(w + .45, h + .45, .2), FRAME); fr.castShadow = true; g.add(fr);
  const mount = new THREE.Mesh(new THREE.PlaneGeometry(w + .16, h + .16), new THREE.MeshBasicMaterial({ color: 0xf4effa }));
  mount.position.z = .105; g.add(mount);
  const art = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: IMAGES[i] ? photoTexture(IMAGES[i]) : paint(kind, w, h, i + 3) }));
  art.position.z = .12; g.add(art);
  const lp = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * .6, 3), .09, .25), G(0xfff0c9)); lp.position.set(0, h / 2 + .45, .25); g.add(lp);
  IN.add(g); g.updateMatrixWorld(true);
  art.userData = { c: art.getWorldPosition(new THREE.Vector3()), n: new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), w, h, i }; artMeshes.push(art);
});
T = scene;

/* ---------- zoom into a frame ---------- */
let focus = null, busy = false, snap = false;
const lk = new THREE.Vector3(0, 2, -1), ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function openArt(u) {
  const t = Math.tan(cam.fov * Math.PI / 360), d = Math.max((u.h + .6) / 2 / t, (u.w + .6) / 2 / (t * cam.aspect)) * 1.05 + .3;
  focus = { c: u.c, n: u.n, d }; $('#at').textContent = `Frame ${u.i + 1} / ${LAYOUT.length}`; $('#ah').textContent = ARTWORKS[u.i][0]; $('#ap').textContent = ARTWORKS[u.i][1];
  $('#art').classList.add('on'); $('#cap').style.opacity = 0;
}
function closeArt() { focus = null; $('#art').classList.remove('on'); }
$('#ax').onclick = closeArt; addEventListener('keydown', e => e.key === 'Escape' && closeArt());
/* ---------- click-to-move, drag-to-look, pinch/scroll zoom ---------- */
const GP = new THREE.Plane(UPV, 0), cvs = renderer.domElement, ptrs = new Map(), cl = (v, a, b) => Math.max(a, Math.min(b, v));
let dest = null, stuck = 0, yaw = 0, el = .85, zoom = 1, moved = 0, pinch = 1;
const mark = new THREE.Mesh(new THREE.RingGeometry(.25, .36, 28), new THREE.MeshBasicMaterial({ color: 0xffe7b0, transparent: true, opacity: .9, depthWrite: false }));
mark.rotation.x = -Math.PI / 2; mark.userData.t = 9;
function markTick(dt) { if (!mark.parent) return; const k = (mark.userData.t += dt); mark.scale.setScalar(1 + k * 1.4); mark.material.opacity = Math.max(0, .9 - k * 1.5); if (k > .6) mark.parent.remove(mark); }
const pdist = () => { const [a, b] = [...ptrs.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
function tap(cx, cy) {
  if (busy) return; if (focus) return closeArt();
  ndc.set(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam);
  if (cur === ID) { const h = ray.intersectObjects(artMeshes)[0]; if (h) return openArt(h.object.userData); }
  const v = new THREE.Vector3(); if (!ray.ray.intersectPlane(GP, v)) return;
  const b = cur.b; dest = [cl(v.x, b[0], b[2]), cl(v.z, b[1], b[3])]; stuck = 0;
  mark.position.set(dest[0], gh(dest[0], dest[1]) + .06, dest[1]); mark.userData.t = 0; cur.scene.add(mark);
}
cvs.addEventListener('pointerdown', e => { cvs.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (ptrs.size === 2) pinch = pdist(); });
cvs.addEventListener('pointermove', e => {
  const o = ptrs.get(e.pointerId); if (!o) return;
  const dx = e.clientX - o[0], dy = e.clientY - o[1]; ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (ptrs.size === 2) { const d = pdist(); zoom = cl(zoom * pinch / d, .55, 1.7); pinch = d; return; }
  if (focus || moved < 8) return; yaw -= dx * .006; el = cl(el + dy * .004, .45, 1.25);
});
cvs.addEventListener('pointerup', e => { if (!ptrs.delete(e.pointerId) || ptrs.size) return; if (moved < 8) tap(e.clientX, e.clientY); });
cvs.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
cvs.addEventListener('wheel', e => { e.preventDefault(); zoom = cl(zoom * (1 + Math.sign(e.deltaY) * .08), .55, 1.7); }, { passive: false });


/* ---------- enter / exit the museum ---------- */
function triggers() { if (busy) return; const p = me.position;
  if (cur === OUT && p.z < -3.9 && Math.abs(p.x) < 1.5) go(ID); else if (cur === ID && p.z > 3 && Math.abs(p.x) < 1.6) go(OUT); }
function go(to) {
  busy = true; $('#fade').style.opacity = 1;
  setTimeout(() => {
    cur = to; [me, pork.g, armK, armP, hand, heart].forEach(o => to.scene.add(o));
    const z = to === ID ? 1.8 : -2.6; me.rotation.y = to === ID ? Math.PI : 0; me.position.set(0, 0, z); pork.g.position.set(1.15, 0, z);
    look.copy(me.position); snap = true; dest = null; closeArt(); if (to === ID) yaw = cl(yaw, -.6, .6); document.body.classList.toggle('dark', to === ID);
    $('#zone').textContent = to === ID ? 'The Hall of Frames' : ZONES[zi][0]; $('#fade').style.opacity = 0; busy = false;
    if (to === ID) say('Tap any frame to look closer');
  }, 380);
}

/* ---------- loop ---------- */
const look = me.position.clone(), clock = new THREE.Clock();
function fit() { cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1 ? 62 : 40; cam.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); }
addEventListener('resize', fit); fit();
cam.position.set(0, 17, 20);
function swing(o, t, on) { o.legs[0].rotation.x = on ? Math.sin(t) * .7 : 0; o.legs[1].rotation.x = on ? -Math.sin(t) * .7 : 0; }
function frame() {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime, p = me.position;
  let walking = false;
  if (dest && !focus && !busy) {
    const dx = dest[0] - p.x, dz = dest[1] - p.z, d = Math.hypot(dx, dz);
    if (d < .12) dest = null;
    else { const mv = step(me, dx / d, dz / d, 4.6, dt); walking = true; me.rotation.y = Math.atan2(dx, dz); stuck = mv < 4.6 * dt * .3 ? stuck + dt : 0; if (stuck > .35) { dest = null; stuck = 0; } }
  }
  p.y = gh(p.x, p.z) + (walking ? Math.abs(Math.sin(t * 11)) * .07 : 0); swing(pl, t * 11, walking);
  ring.scale.setScalar(.8 + Math.sin(t * 3) * .08); follow(dt, t); triggers(); markTick(dt);

  if (cur === OUT) npcs.forEach(n => {
    const g = n.g; let mv = 0;
    if (n.wait > 0) { n.wait -= dt; if (g.position.z < 0 && n.wait > 0) g.rotation.y += (Math.PI - g.rotation.y) * .08; }
    else {
      if (!n.t) n.t = Math.random() < .4 ? [rr(-8, 8), rr(-2.2, -.8)] : [rr(-17, 17), rr(0, 16)];
      const dx = n.t[0] - g.position.x, dz = n.t[1] - g.position.z, d = Math.hypot(dx, dz);
      if (d < .6) { n.t = null; n.wait = rr(2, 6); }
      else { mv = step(g, dx / d, dz / d, n.sp, dt); g.rotation.y = Math.atan2(dx, dz); n.stuck = mv < n.sp * dt * .3 ? n.stuck + dt : 0; if (n.stuck > 1) { n.t = null; n.stuck = 0; } }
    }
    g.position.y = gh(g.position.x, g.position.z) + (mv ? Math.abs(Math.sin(t * 8 + n.sp)) * .05 : 0); swing(n, t * 8 + n.sp * 3, mv > 0);
  });

  orbs.forEach((o, i) => { if (found[i] || cur !== OUT) return; o.rotation.y = t * 1.5; o.position.y = 1.2 + Math.sin(t * 2 + i) * .15; if (Math.hypot(p.x - o.position.x, p.z - o.position.z) < 1.2) collect(i); });
  for (let i = 0; i < N; i++) { pp[i * 3 + 1] += Math.sin(t + i) * .004 + .003; pp[i * 3] += Math.cos(t * .5 + i) * .003; if (pp[i * 3 + 1] > 10) pp[i * 3 + 1] = .5; }
  pg.attributes.position.needsUpdate = true;
  clouds.forEach(c => { c.position.x += dt * .5; if (c.position.x > 50) c.position.x = -50; });
  floaters.forEach(([m, h, y0], i) => { const dy = Math.sin(t * .8 + i * 2) * .5; m.position.y = y0 + dy; h.position.y = y0 + 1.7 + dy; m.rotation.y = t * .1; });
  ring.visible = true;
  let best = zi, bd = 1e9; ZONES.forEach((zn, i) => { const d = Math.hypot(p.x - zn[1], p.z - zn[2]); if (d < bd) { bd = d; best = i; } }); if (best !== zi && cur === OUT) zone(best);
  look.lerp(p, .08);
  let wp, wl;
  if (focus) { wp = focus.c.clone().addScaledVector(focus.n, focus.d); wl = focus.c; }
  else {
    if (cur === ID) yaw = cl(yaw, -.6, .6);
    const R = (cur === ID ? 15 : 24) * zoom, ce = Math.cos(el), tg = new THREE.Vector3(look.x - Math.sin(yaw) * 3, 1.2, look.z - Math.cos(yaw) * 3);
    wp = tg.clone().add(new THREE.Vector3(Math.sin(yaw) * ce, Math.sin(el), Math.cos(yaw) * ce).multiplyScalar(R)); wl = tg;
  }
  const k = snap ? 1 : focus ? .1 : .07; snap = false;
  cam.position.lerp(wp, k); lk.lerp(wl, Math.min(1, k + .03)); cam.lookAt(lk);
  spin.forEach(m => m.rotation.y += dt * .7);
  renderer.render(cur.scene, cam); requestAnimationFrame(frame);
}
zone(1); setTimeout(() => $('#cap').style.opacity = 0, 5000); frame();

/* upgrade.js: ilagay PAGKATAPOS ng script.js */
(() => {
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const put = (parent, geo, mat, x, y, z, s) => { const o = new THREE.Mesh(geo, typeof mat === 'number' ? M(mat) : mat); o.position.set(x, y, z); if (s) o.scale.set(...s); o.castShadow = true; parent.add(o); return o; };
const ball = (p, r, c, x, y, z, s) => put(p, S_(r, 18, 14), c, x, y, z, s);
const flat = c => new THREE.MeshBasicMaterial({ color: c });
const arc = (p, r, x, y, z, a = Math.PI) => put(p, new THREE.TorusGeometry(r, .012, 6, 16, a), flat(0x2b2438), x, y, z);

/* ===== 1. SOBRANG CUTE NA PORCUPINE ===== */
const g = pork.g; [...g.children].forEach(c => g.remove(c));
const BR = 0x9a705a, CR = 0xfff0df, PINK = 0xff9fbd;
ball(g, .27, BR, 0, .31, -.03, [1.08, 1, 1]); ball(g, .2, CR, 0, .29, .15, [1, 1.1, .6]);
const head = new THREE.Group(); head.position.set(0, .72, .06); g.add(head);
ball(head, .36, BR, 0, .02, -.04, [1.1, .98, .95]);
ball(head, .32, CR, 0, -.04, .08, [1.12, .9, .95]);
const open = [], shut = [];
[-1, 1].forEach(s => {
  const e = new THREE.Group(); e.position.set(s * .14, -.02, .37); head.add(e); open.push(e);
  ball(e, .085, flat(0x2b1d33), 0, 0, 0, [1, 1.15, .6]);
  ball(e, .032, flat(0xffffff), .025, .038, .05); ball(e, .015, flat(0xffffff), -.03, -.035, .052);
  const c = arc(head, .065, s * .14, -.04, .41); c.visible = false; shut.push(c);
  ball(head, .07, PINK, s * .25, -.11, .31, [1.1, .65, .4]);
  ball(head, .11, BR, s * .27, .27, .02, [1, 1, .6]); ball(head, .065, PINK, s * .27, .27, .08, [1, 1, .4]);
  ball(g, .085, BR, s * .25, .37, .13, [.9, 1.25, .9]);
});
ball(head, .042, 0x3a2638, 0, -.09, .4, [1.3, .9, 1]);
arc(head, .028, -.028, -.145, .385).rotation.z = Math.PI; arc(head, .028, .028, -.145, .385).rotation.z = Math.PI;
/* malalambot na tusok */
const quill = new THREE.ConeGeometry(.055, .27, 7), tip = S_(.022, 6, 6), QC = [0x7b5266, 0xb98a78, 0xd8b4e8];
function quills(parent, n, rad, cy, cz, keep) {
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = V(Math.cos(a) * r, y, Math.sin(a) * r);
    if (!keep(d)) continue;
    const q = put(parent, quill, QC[i % 3], d.x * rad, cy + d.y * rad, cz + d.z * rad); q.quaternion.setFromUnitVectors(UP, d);
    put(parent, tip, CR, d.x * (rad + .13), cy + d.y * (rad + .13), cz + d.z * (rad + .13));
  }
}
quills(head, 110, .34, .02, -.05, d => d.z < .15 || d.y > .78);
quills(g, 60, .27, .31, -.04, d => d.z < 0 && d.y > -.5);
/* bulaklak sa ulo */
const fl = new THREE.Group(); fl.position.set(.2, .34, .2); fl.rotation.x = -.5; head.add(fl);
for (let i = 0; i < 5; i++) ball(fl, .055, 0xffc2da, Math.cos(i * 1.256) * .065, Math.sin(i * 1.256) * .065, 0, [1, 1, .5]);
ball(fl, .04, 0xffe27a, 0, 0, .03);
pork.legs = [-.12, .12].map(x => { const l = ball(g, .09, 0x80584a, x, .1, .08, [1, .9, 1.25]); return l; });
armP.material.color.set(BR);

/* ===== 2. MGA BENCH + UPO ===== */
const benches = [[-6.5, 4.5], [6.5, 4.5], [-9, 13.5], [9, 13.5]].map(([x, z], i) => {
  const b = new THREE.Group(); b.position.set(x, 0, z); scene.add(b);
  const wood = 0xc89b7b, B = (w, h, d, c, px, py, pz) => put(b, new THREE.BoxGeometry(w, h, d), c, px, py, pz);
  for (let k = 0; k < 3; k++) B(2.5, .09, .2, wood, 0, .5, -.23 + k * .23);
  [.86, 1.12].forEach(y => B(2.5, .17, .08, wood, 0, y, -.36));
  [-1.2, 1.2].forEach(px => { B(.12, .5, .7, P.deep, px, .25, 0); B(.1, .75, .1, P.deep, px, .85, -.36); });
  if (i < 2) solids.push([x - 1.25, z - .4, x + 1.25, z + .35]);
  return { g: b, x, z };
});
function sitKit(a, fur, pad, sc) {
  const feet = [-.14, .14].map(x => { const f = new THREE.Group(); f.position.set(x, .12, .27 / sc + .1); a.add(f);
    ball(f, .1, fur, 0, 0, 0, [1, 1, 1.15]); ball(f, .055, pad, 0, -.005, .1, [1, 1, .4]);
    [-.05, 0, .05].forEach(t => ball(f, .022, pad, t, .065, .085)); f.visible = false; return f; });
  return feet;
}
const kFeet = sitKit(me, 0xa7a3b8, 0xf6b8d0, 1.3), pFeet = sitKit(g, BR, PINK, 1.5);
const kOpen = me.children.filter(c => c.isMesh && Math.abs(c.position.x) < .2 && c.position.y > .78 && c.position.y < .86 && c.position.z > .3 && c.position.z < .4);
const kShut = [-1, 1].map(s => { const c = arc(me, .058, s * .16, .78, .37); c.visible = false; return c; });
const hearts = Array.from({ length: 5 }, () => { const h = heart.clone(); h.visible = false; scene.add(h); return h; });
const btn = document.createElement('button');
btn.style.cssText = 'position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:6;display:none;border:0;border-radius:999px;padding:12px 22px;background:#7fa384;color:#fff;font:700 14px Nunito Sans,sans-serif;cursor:pointer';
document.body.appendChild(btn);
let sit = null, want = null, near = null, ry = 0, rp = -.7;
function sitDown(b) { sit = b; want = null; dest = null; ry = 0; rp = -.25; zoom = 1; say('Just sitting here with you'); }
function stand() {
  if (!sit) return; me.position.set(sit.x, 0, sit.z + 1); pork.g.position.set(sit.x + 1.1, 0, sit.z + 1); sit = null; rp = -.7;
  me.rotation.z = g.rotation.z = 0; head.rotation.set(0, 0, 0);
}
btn.onclick = () => sit ? stand() : near && sitDown(near);
const oTap = tap, oFollow = follow;
tap = (cx, cy) => {
  if (busy) return;
  stand(); want = null;
  if (cur === OUT) {
    ndc.set(cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2); ray.setFromCamera(ndc, cam);
    const h = ray.intersectObjects(benches.map(b => b.g), true)[0];
    if (h) { want = benches.find(b => b.g === h.object.parent); dest = [want.x, want.z + .8]; stuck = 0; return; }
  }
  oTap(cx, cy);
};
follow = (dt, t) => { if (!sit) oFollow(dt, t); };
[$('#map'), ...$('#nums').children].forEach(el => { const f = el.onclick; el.onclick = e => { stand(); f(e); }; });
function pose(t) {
  near = cur === OUT ? benches.find(b => Math.hypot(me.position.x - b.x, me.position.z - b.z) < 1.9) : null;
  if (want && Math.hypot(me.position.x - want.x, me.position.z - want.z) < 1.7) sitDown(want);
  btn.style.display = sit || near ? 'block' : 'none'; btn.textContent = sit ? 'Tumayo' : 'Umupo 🪑';
  const on = !!sit, happy = on && (t % 5) > 3, blink = (t % 3.4) < .13;
  [...kFeet, ...pFeet].forEach((f, i) => { f.visible = on; f.position.y = .12 + Math.sin(t * 3 + i * 2) * .035; });
  [...pl.legs, ...pork.legs].forEach(l => l.visible = !on);
  kOpen.forEach(o => o.visible = !happy); kShut.forEach(o => o.visible = happy);
  open.forEach(o => { o.visible = !happy; o.scale.y = blink ? .1 : 1; }); shut.forEach(o => o.visible = happy);
  hearts.forEach((h, i) => {
    h.visible = on; if (!on) return; const k = (t * .35 + i / 5) % 1;
    h.position.set(sit.x + Math.sin(k * 7 + i) * .4, 1.8 + k * 1.8, sit.z); h.scale.setScalar(.8 * Math.sin(k * Math.PI)); h.quaternion.copy(cam.quaternion);
  });
  if (!on) return;
  ring.visible = false; heart.position.set(sit.x, 2.35 + Math.sin(t * 3) * .06, sit.z);
  me.position.set(sit.x - .52, .45, sit.z); g.position.set(sit.x + .52, .45, sit.z);
  me.rotation.set(0, 0, -.1 + Math.sin(t * 1.5) * .025); g.rotation.set(0, 0, .12 + Math.sin(t * 1.5) * .025);
  head.rotation.z = .16 + Math.sin(t * 2) * .05;
  const mid = V(sit.x, .82, sit.z + .25);
  limb(armK, V(sit.x - .28, .95, sit.z + .1), mid); limb(armP, V(sit.x + .28, .95, sit.z + .1), mid); hand.position.copy(mid);
}

/* ===== 3. MAS COOL NA MUSEUM ===== */
const HUE = [0xff8fd0, 0x8fd8ff, 0xc59bff, 0x8fffd0];
IN.traverse(o => { if (!o.isMesh || !o.material.color) return; const h = o.material.color.getHex(); if (h === 0xe9e0f6) o.material.color.set(0x34275c); if (h === 0xb7a3dd) o.material.color.set(0x1f1740); });
IN.background.set(0x120c26); IN.fog.color.set(0x120c26);
const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d');
c.fillStyle = '#0d0924'; c.fillRect(0, 0, 512, 512);
['#7b3fb5', '#2d6fb0', '#b0447f', '#3b2f8f'].forEach((col, i) => { const x = 100 + i * 105, y = 130 + (i % 2) * 230, r = c.createRadialGradient(x, y, 0, x, y, 190); r.addColorStop(0, col); r.addColorStop(1, 'transparent'); c.fillStyle = r; c.fillRect(0, 0, 512, 512); });
for (let i = 0; i < 600; i++) { c.fillStyle = 'rgba(255,255,255,' + Math.random() + ')'; c.fillRect(Math.random() * 512, Math.random() * 512, 1.5, 1.5); }
put(IN, new THREE.PlaneGeometry(25, 36), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), fog: false }), 0, 10.05, -13).rotation.x = Math.PI / 2;
const neon = [];
[-1, 1].forEach(s => [[2.45, .08], [11.8, 2.3], [11.6, 9.1]].forEach(([x, y], i) => { const m = put(IN, new THREE.BoxGeometry(.07, .07, 33), flat(HUE[i]), s * x, y, -13); m.castShadow = false; neon.push(m); }));
artMeshes.forEach((art, i) => {
  const fr = art.parent, u = art.userData, k = u.i === 10 ? 1.12 : 1.22;
  fr.scale.set(k, k, 1); if (u.i > 10) fr.position.x = Math.sign(fr.position.x) * 9.6;
  u.w *= k; u.h *= k; fr.position.y = Math.max(u.h / 2 + 1.3, 3.5);
  const glow = put(fr, new THREE.PlaneGeometry(u.w / k + .8, u.h / k + .8), flat(HUE[i % 4]), 0, 0, -.08); glow.castShadow = false; neon.push(glow);
  put(fr, new THREE.ConeGeometry(u.w / k * .5, 2.4, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), 0, u.h / k / 2 - .7, .6, [1, 1, .3]).castShadow = false;
  fr.updateMatrixWorld(true); art.getWorldPosition(u.c);
});
const gem = put(IN, new THREE.IcosahedronGeometry(1, 0), M(0xff9fd8, { emissive: 0xc0408f, metalness: .5, roughness: .2, flatShading: true }), 0, 6, -15);
const rings = [1.6, 2.1, 2.6].map((r, i) => put(IN, new THREE.TorusGeometry(r, .035, 8, 64), flat(HUE[i]), 0, 6, -15));
const n = 350, pos = new Float32Array(n * 3);
for (let i = 0; i < n; i++) pos.set([rr(-11, 11), rr(.3, 9.5), rr(-29, 3)], i * 3);
const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffe6a8, size: .11, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); IN.add(dust);
const pillars = IN.children.filter(o => o.geometry && o.geometry.type === 'CylinderGeometry' && Math.abs(Math.abs(o.position.x) - 8.6) < .01);

/* ===== 4. 360° CAMERA ===== */
cvs.style.touchAction = 'none';
const st = document.createElement('style'); st.textContent = '.dark #cap,.dark header{color:#f4effa}'; document.head.appendChild(st);
const touches = new Map();
cvs.addEventListener('pointerdown', e => touches.set(e.pointerId, [e.clientX, e.clientY]));
['pointerup', 'pointercancel'].forEach(n => cvs.addEventListener(n, e => touches.delete(e.pointerId)));
cvs.addEventListener('pointermove', e => {
  const o = touches.get(e.pointerId); if (!o) return;
  if (touches.size === 1 && !focus) { ry -= (e.clientX - o[0]) * .007 * (Math.cos(rp) < 0 ? -1 : 1); rp -= (e.clientY - o[1]) * .007; }
  touches.set(e.pointerId, [e.clientX, e.clientY]);
});
const cp = cam.position.clone(), cq = cam.quaternion.clone(), mx = new THREE.Matrix4(), eu = new THREE.Euler();
let last = cur;
const render = renderer.render;
renderer.render = (sc, camera) => {
  const t = clock.elapsedTime, moved = last !== cur; if (moved) { last = cur; ry = 0; rp = cur === ID ? -.3 : -.7; }
  pose(t);
  let wp, wq;
  if (focus) { wp = focus.c.clone().addScaledVector(focus.n, focus.d); wq = new THREE.Quaternion().setFromRotationMatrix(mx.lookAt(wp, focus.c, UP)); }
  else {
    wq = new THREE.Quaternion().setFromEuler(eu.set(rp, ry, 0, 'YXZ'));
    const f = V(0, 0, -1).applyQuaternion(wq), tg = sit ? V(sit.x, 1.2, sit.z) : me.position.clone().add(V(0, 1.4, 0));
    let d = (sit ? 7 : cur === ID ? 10 : 22) * zoom;
    const lo = cur === ID ? [-11.4, .5, -29.4] : [-999, .5, -999], hi = cur === ID ? [11.4, 9.5, 14] : [999, 999, 999];
    ['x', 'y', 'z'].forEach((a, i) => { if (Math.abs(f[a]) > .001) d = Math.min(d, ((f[a] < 0 ? hi[i] : lo[i]) - tg[a]) / -f[a]); });
    wp = tg.addScaledVector(f, -Math.max(d, 3));
    ['x', 'y', 'z'].forEach((a, i) => wp[a] = cl(wp[a], lo[i], hi[i]));
  }
  cp.lerp(wp, moved ? 1 : .09); cq.slerp(wq, moved ? 1 : .14);
  cam.position.copy(cp); cam.quaternion.copy(cq);
  pillars.forEach(p => p.visible = !focus);
  if (cur === ID) {
    neon.forEach((m, i) => m.material.color.setHSL((t * .04 + i * .13) % 1, .85, .68));
    gem.rotation.set(t * .5, t * .8, 0); gem.position.y = 6 + Math.sin(t) * .3;
    rings.forEach((r, i) => { r.rotation.set(t * (.3 + i * .15), t * (.5 - i * .1), 0); r.position.y = gem.position.y; });
    dust.rotation.y = Math.sin(t * .1) * .04; dust.position.y = Math.sin(t * .5) * .25;
  }
  render.call(renderer, sc, camera);
};
})();

/* ===== FLUFFY KOALA + FOOD STALLS: i-paste sa pinakadulo ng script.js ===== */
(() => {
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const put = (p, geo, c, x, y, z) => { const o = new THREE.Mesh(geo, typeof c === 'object' ? c : M(c)); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; };

/* mas maliit ang porcupine */
pork.g.scale.setScalar(1.02);

/* smooth na koala, cute na mata at ngiti */
me.children.filter(o => o.isMesh && Math.abs(Math.abs(o.position.x) - .16) < .001 && Math.abs(o.position.y - .8) < .001).forEach(e => {
  e.scale.set(1.3, 1.45, 1);
  put(e, S_(.022, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), .018, .025, .055);
});
[-1, 1].forEach(s => put(me, new THREE.TorusGeometry(.03, .011, 6, 12, Math.PI), 0x33293f, s * .03, .605, .355).rotation.z = Math.PI);

/* ---------- mga stall ---------- */
const STALLS = [
  { name: 'Takoyaki', sub: 'Hot off the griddle', emoji: '🐙', x: -12.5, z: 2, c: '#e0534f', d: '#7d2430', items: [['Classic Octopus', '🐙'], ['Cheese Burst', '🧀'], ['Smoky Bacon', '🥓'], ['Creamy Crab', '🦀']] },
  { name: 'Grill House', sub: 'Charcoal barbecue & chicken', emoji: '🔥', x: 12.5, z: 7, c: '#d98a3d', d: '#6b3d22', items: [['Pork Barbecue', '🍢'], ['Chicken Inasal', '🍗'], ['Grilled Pork Belly', '🥓'], ['Chicken Intestine', '🍡'], ['Grilled Hotdog', '🌭']] },
  { name: 'Cloud Café', sub: 'Coffee, matcha and more', emoji: '☕', x: -9, z: 8.5, c: '#8f74cc', d: '#43316e', items: [['Espresso', '#4a2c1d'], ['Americano', '#6b4128'], ['Cappuccino', '#c9a27e'], ['Café Latte', '#d8b894'], ['Spanish Latte', '#e3c49a'], ['Mocha', '#8a5a44'], ['Caramel Macchiato', '#d99a4e'], ['Matcha Latte', '#9bbf6a'], ['Strawberry Matcha', '#f08ca0'], ['Ube Latte', '#9a6fc4'], ['Strawberry Milk', '#f7b3c6'], ['Chocolate', '#7a4a32']] },
  { name: 'Sweet Dreams', sub: 'Desserts made with love', emoji: '🍨', x: 9, z: 8.5, c: '#ee7fb0', d: '#8a3562', items: [['Halo-Halo', '🍧'], ['Ube Ice Cream', '🍨'], ['Leche Flan', '🍮'], ['Mango Graham', '🥭'], ['Strawberry Crepe', '🍓']] },
];
const steam = [];
function draw(w, h, fn) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); return cv; }
const icon = v => draw(128, 128, c => {
  if (v[0] !== '#') { c.font = '96px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(v, 64, 70); return; }
  c.fillStyle = v; c.beginPath(); c.moveTo(30, 38); c.lineTo(98, 38); c.lineTo(86, 120); c.lineTo(42, 120); c.fill();
  c.fillStyle = '#fff8ee'; c.fillRect(24, 26, 80, 14); c.fillStyle = '#e58fb4'; c.fillRect(70, 2, 8, 26);
});
const sprite = (v, s) => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(icon(v)) })); o.scale.set(s, s, 1); return o; };

STALLS.forEach((st, n) => {
  const g = st.g = new THREE.Group(); g.position.set(st.x, 0, st.z); scene.add(g);
  const B = (w, h, d, c, x, y, z) => put(g, new THREE.BoxGeometry(w, h, d), c, x, y, z);
  const C = (r1, r2, h, c, x, y, z, seg = 20) => put(g, new THREE.CylinderGeometry(r1, r2, h, seg), c, x, y, z);
  const O = (r, c, x, y, z) => put(g, S_(r, 18, 14), c, x, y, z);
  const puff = (x, y, z, c) => { for (let i = 0; i < 5; i++) { const m = O(.09, new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false }), x, y, z); m.castShadow = false; steam.push({ m, x, y, k: i / 5 }); } };
  /* deck, counter, posts */
  B(3.5, .08, 3.3, 0xc99b78, 0, .06, .6); B(2.8, .95, .7, st.c, 0, .56, 0); B(3.05, .12, .9, 0xfff3df, 0, 1.08, 0);
  for (let i = 0; i < 9; i++) B(.12, .7, .04, 0xfff3df, -1.2 + i * .3, .55, .37);
  B(2.9, 1.7, .08, st.d, 0, 1.6, -1);
  [-1.45, 1.45].forEach(x => { C(.07, .07, 2.7, 0xfff3df, x, 1.4, .35); C(.07, .07, 2.7, 0xfff3df, x, 1.4, -1); O(.12, G(0xffd86b), x, 2.8, .35); });
  /* scalloped awning */
  for (let i = 0; i < 9; i++) { const c = i % 2 ? 0xfff8ee : st.c, x = -1.44 + i * .36;
    B(.36, .09, 1.75, c, x, 2.82, -.3).rotation.x = .2; C(.18, .18, .07, c, x, 2.62, .58).rotation.x = Math.PI / 2; }
  /* string lights at mga parol */
  for (let i = 0; i < 11; i++) { const x = -1.4 + i * .28; O(.045, G([0xffe08a, 0xffa6c9, 0xa8e6ff][i % 3]), x, 2.42 - Math.sin(i / 10 * Math.PI) * .18, .62); }
  [-1.68, 1.68].forEach(x => { const l = O(.24, G(n ? 0xffc978 : 0xff6a55), x, 2.12, .5); l.scale.y = 1.25; C(.12, .12, .07, st.d, x, 2.43, .5); C(.12, .12, .07, st.d, x, 1.81, .5); });
  /* glowing sign */
  const sign = draw(768, 160, c => { c.fillStyle = st.d; c.fillRect(0, 0, 768, 160); c.strokeStyle = '#ffe9a8'; c.lineWidth = 10; c.strokeRect(14, 14, 740, 132);
    c.fillStyle = '#fff8ee'; c.textAlign = 'center'; c.font = 'bold 66px Georgia'; c.shadowColor = st.c; c.shadowBlur = 22; c.fillText(st.emoji + ' ' + st.name, 384, 104); });
  put(g, new THREE.PlaneGeometry(2.7, .56), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sign) }), 0, 3.3, .45);
  /* sariling tema */
  if (n === 0) { [-.75, -.25, .25, .75].forEach(x => B(.45, .5, .04, 0xc9373f, x, 2.3, .5));
    B(1.2, .12, .5, 0x3a3440, -.6, 1.2, 0); for (let i = 0; i < 8; i++) O(.11, 0xd9984e, -1.05 + (i % 4) * .3, 1.3, -.1 + (i > 3) * .22);
    O(.5, 0xd9984e, 0, 4.1, 0); O(.34, 0x6b3020, 0, 4.36, .08).scale.y = .65; O(.1, 0x5f9a55, 0, 4.64, .12); puff(-.6, 1.4, 0, 0xffffff); }
  if (n === 1) { for (let i = 0; i < 24; i++) B(.09, .5, .09, 0xd8b35f, -1.45 + i * .126, 2.98, -.85).rotation.x = .6;
    B(1.4, .2, .55, 0x2f2a30, -.55, 1.24, 0); for (let i = 0; i < 6; i++) { B(.14, .05, .4, G(0xff6a2a), -1.05 + i * .2, 1.35, 0); B(.04, .04, .62, 0xe8c98a, -1.05 + i * .2, 1.42, 0); O(.08, 0xa8502c, -1.05 + i * .2, 1.44, .05).scale.z = 1.8; }
    O(.42, 0xb5622f, 0, 4.1, 0).scale.y = 1.25; C(.08, .1, .55, 0xfff3df, .38, 3.7, 0).rotation.z = .8; O(.13, 0xfff3df, .58, 3.5, 0); puff(-.55, 1.5, 0, 0x9a93a0); }
  if (n === 2) { B(.75, .55, .45, 0xc9c4d8, -.85, 1.42, -.05); B(.2, .1, .15, G(0x8fffd0), -.85, 1.55, .2);
    C(.46, .34, .65, 0xfff8ee, 0, 3.95, 0); C(.42, .42, .05, 0x8a5a44, 0, 4.29, 0); put(g, new THREE.TorusGeometry(.2, .065, 10, 20), 0xfff8ee, .48, 3.96, 0); puff(0, 4.4, 0, 0xffffff); }
  if (n === 3) { put(g, new THREE.ConeGeometry(.36, .85, 18), 0xe0a860, 0, 3.95, 0).rotation.x = Math.PI;
    O(.4, 0xf7a3c6, 0, 4.45, 0); O(.3, 0xfff3df, 0, 4.82, 0); O(.11, 0xd92f4c, 0, 5.13, 0);
    [-1, -.6].forEach((x, i) => { C(.15, .11, .2, 0x8f74cc, x, 1.24, 0); O(.16, i ? 0xfff3df : 0xf7a3c6, x, 1.4, 0); O(.045, 0xd92f4c, x, 1.56, 0); }); }
  st.items.slice(0, 4).forEach((it, i) => { const s = sprite(it[1], .34); s.position.set(.1 + i * .38, 1.32, .25); g.add(s); });
  /* tindera o tindero na may apron */
  const v = person(st.c, 0xfff8ee, pick(SK), null); g.add(v.g); v.g.position.set(0, .14, -.55);
  put(v.g, new THREE.BoxGeometry(.3, .34, .03), 0xfff8ee, 0, .6, .24);
  [-.06, .06].forEach(x => put(v.g, S_(.025, 8, 8), 0x2b2438, x, 1.08, .18));
  [-.55, .55].forEach(x => { C(.3, .3, .12, st.c, x, .4, 1.9); C(.31, .31, .04, 0xfff3df, x, .47, 1.9); C(.06, .14, .32, st.d, x, .2, 1.9); });
  solids.push([st.x - 1.55, st.z - 1.1, st.x + 1.55, st.z + .45]);
});

/* ---------- panel ---------- */
const css = document.createElement('style');
css.textContent = `#shop{position:fixed;right:10px;top:50%;width:clamp(200px,56vw,310px);max-height:84dvh;display:none;flex-direction:column;gap:10px;padding:14px;border-radius:26px;
background:linear-gradient(170deg,#fffdf8,#f3ecff);border:2px solid #fff;box-shadow:-18px 22px 40px rgba(40,25,80,.35),inset 0 0 0 4px var(--a);z-index:7;text-align:center;
transform:translateY(-50%) perspective(900px) rotateY(-13deg);transform-origin:right center;animation:shopIn .45s ease-out}
@keyframes shopIn{from{opacity:0;transform:translate(60%,-50%) perspective(900px) rotateY(-45deg)}}
@media (prefers-reduced-motion:reduce){#shop{animation:none}}
#shop header{position:static;display:block;border-radius:18px;padding:10px 8px;background:var(--b);color:#fff}
#shop header span{display:block;font-size:34px;line-height:1.1}#shop h3{font:500 22px Newsreader,serif}#shop header small{font-size:11px;opacity:.85}
#shop p{font-size:12px;font-weight:600}#shop .list{overflow:auto;min-height:0;display:flex;flex-direction:column;gap:6px;padding:2px}
#shop button{display:flex;align-items:center;gap:8px;text-align:left;border:2px solid transparent;border-radius:16px;padding:7px 9px;background:#fff;color:var(--ink);font:700 12px 'Nunito Sans',sans-serif;cursor:pointer;box-shadow:0 3px 0 rgba(67,49,110,.12);flex-shrink:0}
#shop button.on{border-color:var(--a);background:#fff4d9}#shop button.on:after{content:'✓';margin-left:auto;color:var(--a);font-size:16px}
#shop .go,#shop .no{justify-content:center}#shop .go{background:var(--a);color:#fff}#shop img{width:32px;height:32px;border-radius:10px;background:#f6f0ff;padding:2px}`;
document.head.appendChild(css);
const panel = document.createElement('section'); panel.id = 'shop'; document.body.appendChild(panel);
let cur_ = null, mode = null, view = null, t0 = 0, chosen = [], food = [];
const vArm = put(scene, new THREE.CylinderGeometry(.07, .07, 1, 8), 0xf6dcc4, 0, 0, 0), pow = sprite('✨', 1); scene.add(pow); vArm.visible = pow.visible = false;
const button = (txt, fn, cls = '') => { const b = document.createElement('button'); b.textContent = txt; b.className = cls; b.onclick = fn; return b; };
function show(title, ...nodes) {
  const h = document.createElement('header');
  h.innerHTML = `<span>${cur_.emoji}</span><h3>${cur_.name}</h3><small>${cur_.sub}</small>`;
  const p = document.createElement('p'); p.textContent = title;
  panel.style.setProperty('--a', cur_.c); panel.style.setProperty('--b', cur_.d);
  panel.replaceChildren(h, p, ...nodes); panel.style.display = 'flex'; $('#cap').style.opacity = 0;
}
function look(z, dist) {
  const m = Math.min(.6, (panel.offsetWidth + 10) / innerWidth), k = Math.tan(cam.fov * Math.PI / 360) * cam.aspect;
  const d = Math.max(dist, Math.min(14, 3.7 / (2 * k * (1 - m))));
  view = focus = { c: V(cur_.x + m * d * k, 1.7, cur_.z + z), n: V(0, .25, 1).normalize(), d };
}
let hidden = [];
function reveal() { hidden.forEach(o => o.visible = true); hidden = []; }
function unblock(st) {
  const skip = [armK, armP, hand, heart];
  hidden = [...scene.children.filter(o => o.isMesh && !skip.includes(o) && o.position.y > .5 && o.position.y < 4), ...npcs.map(n => n.g)]
    .filter(o => Math.abs(o.position.x - st.x) < 3.5 && o.position.z > st.z + .8 && o.position.z < st.z + 14);
  hidden.forEach(o => o.visible = false);
}
function clear() { food.forEach(f => scene.remove(f)); food = []; vArm.visible = pow.visible = false; }
function leave() {
  if (!mode) return;
  clear(); reveal(); panel.style.display = 'none'; armP.visible = hand.visible = heart.visible = true;
  me.position.set(cur_.x, 0, cur_.z + 3); pork.g.position.set(cur_.x + 1.1, 0, cur_.z + 3);
  if (focus === view) focus = null; mode = null;
}
function open(st) {
  oTap(-9999, -9999); dest = null; leave();
  cur_ = st; mode = 'menu'; chosen = []; unblock(st);
  const list = document.createElement('div'); list.className = 'list';
  st.items.forEach(it => {
    const b = button(it[0], () => {
      const i = chosen.indexOf(it);
      if (i < 0) { if (chosen.length === 2) return; chosen.push(it); } else chosen.splice(i, 1);
      b.classList.toggle('on', i < 0); pay.disabled = !chosen.length; pay.style.opacity = chosen.length ? 1 : .5;
    });
    const img = new Image(); img.src = icon(it[1]).toDataURL(); b.prepend(img); list.append(b);
  });
  const pay = button('✋ Pay with a high five', () => { mode = 'five'; t0 = clock.elapsedTime; show('High five! ✋'); look(0, 7); }, 'go');
  pay.disabled = true; pay.style.opacity = .5;
  show('“Hi Koala! What would you two like?” Pick up to 2.', list, pay, button('Maybe later', leave, 'no'));
  look(0, 7);
}
function eat() {
  mode = 'eat'; vArm.visible = pow.visible = false;
  chosen.forEach((it, i) => { const s = sprite(it[1], .45); s.userData.i = i; scene.add(s); food.push(s); });
  if (food.length === 1) { const s = sprite(chosen[0][1], .45); s.userData.i = 1; scene.add(s); food.push(s); }
  show('“Thanks for the high five! Enjoy!” 💛', button('Let’s go', leave, 'go'));
  look(1, 8);
}

const oTap = tap, oFollow = follow, oRender = renderer.render;
tap = (cx, cy) => {
  if (busy || mode === 'five') return;
  if (cur === OUT) {
    ndc.set(cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2); ray.setFromCamera(ndc, cam);
    const h = ray.intersectObjects(STALLS.map(s => s.g), true)[0];
    if (h) { let o = h.object; while (o.parent !== scene) o = o.parent; return open(STALLS.find(s => s.g === o)); }
  }
  if (mode) return leave();
  oTap(cx, cy);
};
follow = (dt, t) => { if (!mode) oFollow(dt, t); };
addEventListener('keydown', e => e.key === 'Escape' && leave());
[$('#map'), ...$('#nums').children].forEach(el => { const f = el.onclick; el.onclick = e => { leave(); f(e); }; });

renderer.render = (sc, camera) => {
  const t = clock.elapsedTime;
  steam.forEach(p => { const k = (t * .35 + p.k) % 1; p.m.position.set(p.x + Math.sin(k * 6 + p.k * 9) * .12, p.y + k * .9, p.m.position.z); p.m.scale.setScalar(.5 + k * 1.4); p.m.material.opacity = .55 * (1 - k); });
  if (mode) {
    const { x, z } = cur_, k = pork.g;
    heart.visible = hand.visible = armP.visible = false; ring.visible = false;
    if (mode === 'eat') {
      me.position.set(x - .55, .45, z + 1.9); k.position.set(x + .55, .47, z + 1.9);
      me.rotation.set(0, 0, -.08); k.rotation.set(0, 0, .1); armK.visible = false;
      food.forEach(f => { const i = f.userData.i, bite = Math.max(0, Math.sin(t * 4 + i * 2)); f.position.set(x + (i ? .55 : -.55), .72 + bite * .13, z + 2.4); });
    } else {
      const p = mode === 'five' ? Math.min(1, (t - t0) / .7) : 0, hit_ = p === 1;
      me.position.set(x - .9, Math.sin(p * Math.PI) * .35, z + .95); me.rotation.set(0, 2.3, 0);
      k.position.set(x + .9, 0, z + .95); k.rotation.set(0, -2.3, 0);
      armK.visible = vArm.visible = mode === 'five';
      if (mode === 'five') {
        const meet = V(x - .45, .9 + p * .7, z + .35);
        limb(armK, V(x - .72, .65 + me.position.y, z + .85), meet); limb(vArm, V(x - .2, 1.05, z - .45), meet);
        pow.visible = hit_; pow.position.copy(meet); pow.scale.setScalar(.7 + Math.sin(t * 20) * .2);
        if (t - t0 > 1.6) eat();
      }
    }
    if (focus !== view) leave();
  } else armK.visible = true;
  oRender.call(renderer, sc, camera);
};
})();