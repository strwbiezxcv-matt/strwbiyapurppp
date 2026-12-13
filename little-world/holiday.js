/* HOLIDAY UPDATE: load after script.js and photos.js */
(() => {
const V = (x, y, z) => new THREE.Vector3(x, y, z), mats = {};
const mat = c => mats[c] || (mats[c] = M(c)), glow = c => mats['g' + c] || (mats['g' + c] = G(c));
const put = (p, geo, c, x, y, z, s) => { const o = new THREE.Mesh(geo, typeof c === 'object' ? c : mat(c)); o.position.set(x, y, z); if (s) o.scale.set(...s); p.add(o); return o; };
const BALL = S_(1, 12, 10), STEM = new THREE.CylinderGeometry(1, 1, 1, 8), CONE = new THREE.ConeGeometry(1, 1, 16), BOX = new THREE.BoxGeometry(1, 1, 1);
const ball = (p, r, c, x, y, z, s = [1, 1, 1]) => put(p, BALL, c, x, y, z, [r * s[0], r * s[1], r * s[2]]);
const rod = (p, r, h, c, x, y, z) => put(p, STEM, c, x, y, z, [r, h, r]);
const group = (x, z, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); return g; };
const props = [], lights = [], sway = [];

/* ---------- remove the old trees ---------- */
const trunks = scene.children.filter(o => o.isMesh && o.geometry.type === 'CylinderGeometry' && o.material.color.getHex() === 0xa38bb8);
const pines = scene.children.filter(o => o.isMesh && o.geometry.type === 'ConeGeometry' && o.geometry.parameters.height === 3.4);
const spots = trunks.map(o => [o.position.x, o.position.z, o.geometry.parameters.height / 1.2]);
const crowns = scene.children.filter(o => o.isMesh && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.radius > .7 && o.geometry.parameters.radius < 1.3 && spots.some(([x, z]) => o.position.x === x && o.position.z === z));
[...trunks, ...crowns, ...pines].forEach(o => scene.remove(o));
const front = (x, z) => x > 10 && x < 15 && z > 8 && z < 15; // in front of Grill House
for (let i = hit.length - 1; i >= 0; i--) if (front(hit[i][0], hit[i][1])) hit.splice(i, 1);

/* ---------- blossom trees with fairy lights ---------- */
const LEAF = [[0xf7a8cf, 0xffc9e1], [0xb9a0ee, 0xd5c4fb], [0x7fbf93, 0xa9dcb4]];
spots.filter(([x, z]) => !front(x, z)).forEach(([x, z, k], n) => {
  const g = group(x, z); g.scale.setScalar(k); props.push(g);
  rod(g, .16, 1.5, 0x9a6f5e, 0, .75, 0).castShadow = true;
  [-1, 1].forEach(s => rod(g, .07, .7, 0x9a6f5e, s * .25, 1.45, 0).rotation.z = -s * .75);
  const top = new THREE.Group(); top.position.y = 2.1; g.add(top); sway.push(top);
  [[0, .2, 0, .85], [-.7, -.1, .1, .6], [.7, -.1, 0, .62], [0, .85, 0, .6], [.15, -.05, .6, .58], [-.1, 0, -.6, .55]].forEach(([a, b, c, r], i) => ball(top, r, LEAF[n % 3][i % 2], a, b, c).castShadow = true);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, y = -.5 + i * .09; lights.push(ball(top, .05, glow(i % 2 ? 0xfff0a8 : 0xffffff), Math.cos(a) * 1.05, y, Math.sin(a) * .9)); }
});

/* ---------- Christmas trees ---------- */
const DECO = [0xff4f6d, 0xffd45c, 0x6ec8ff, 0xff9ad0, 0xffffff];
pines.forEach(o => {
  const g = group(o.position.x, o.position.z); props.push(g);
  rod(g, .17, .5, 0x8a5a44, 0, .25, 0);
  [[.95, 1.2, .95], [.75, 1.1, 1.65], [.55, 1, 2.3]].forEach(([r, h, y]) => {
    put(g, CONE, 0x2f8a5b, 0, y, 0, [r, h, r]).castShadow = true;
    put(g, new THREE.TorusGeometry(r * .78, .035, 6, 32), glow(0xffd45c), 0, y - h * .28, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 9; i++) { const a = i * .7 + y, q = r * .8; lights.push(ball(g, .085, glow(DECO[i % 5]), Math.cos(a) * q, y - h * .3 + .16, Math.sin(a) * q)); }
  });
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .13 : .3; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  put(g, new THREE.ExtrudeGeometry(star, { depth: .08, bevelEnabled: false }), glow(0xffd83d), 0, 3.02, -.04);
  [[-.75, .55, 0xff4f6d], [.7, .6, 0x6ec8ff], [.1, .95, 0xb58cff]].forEach(([x, z, c]) => { put(g, BOX, c, x, .19, z, [.38, .38, .38]); put(g, BOX, 0xfff3df, x, .19, z, [.4, .39, .08]); put(g, BOX, 0xfff3df, x, .19, z, [.08, .39, .4]); ball(g, .07, 0xfff3df, x, .42, z); });
});

/* ---------- sunflowers with faces, plus bees ---------- */
const flowers = [], bees = [];
const spotsF = [];
for (let z = .5; z < 16; z += 2.6) spotsF.push([-18.7, z], [18.7, z]);
for (let x = 5; x < 17; x += 2.3) spotsF.push([-x, 16.9], [x, 16.9]);
spotsF.forEach(([x, z], i) => {
  const g = group(x, z), h = 1.1 + (i % 3) * .25; props.push(g); flowers.push(g); hit.push([x, z, .3]);
  rod(g, .06, h, 0x4f9a55, 0, h / 2, 0);
  [-1, 1].forEach(s => ball(g, .22, 0x69b45f, s * .2, h * .45, 0, [1.2, .35, .6]).rotation.z = s * .5);
  const f = new THREE.Group(); f.position.set(0, h + .1, .05); f.rotation.x = -.25; g.add(f);
  for (let j = 0; j < 24; j++) { const a = j * Math.PI / 12, r = j % 2 ? .34 : .4; const p = ball(f, .14, j % 2 ? 0xffb52e : 0xffdc3a, Math.cos(a) * r, Math.sin(a) * r, j % 2 ? .02 : -.03, [1.5, .55, .25]); p.rotation.z = a; }
  ball(f, .29, 0x7a4a2c, 0, 0, .02, [1, 1, .5]);
  [-1, 1].forEach(s => { ball(f, .045, 0x231726, s * .1, .05, .17); ball(f, .015, glow(0xffffff), s * .1 + .015, .07, .21); ball(f, .045, 0xff8fa8, s * .17, -.05, .15, [1, .6, .3]); });
  put(f, new THREE.TorusGeometry(.06, .014, 6, 12, Math.PI), 0x231726, 0, -.06, .18).rotation.z = Math.PI;
});
[3, 8, 13, 18].forEach(i => { const b = group(0, 0); ball(b, .1, 0xffd23f, 0, 0, 0, [1.3, 1, 1]); ball(b, .102, 0x2b2438, 0, 0, 0, [.35, 1, 1]); [-1, 1].forEach(s => ball(b, .07, 0xffffff, 0, .11, s * .06, [1, .3, 1])); bees.push([b, flowers[i % flowers.length]]); });

/* ---------- festive people ---------- */
const folk = npcs.map((n, i) => {
  const g = n.g, coat = g.children[0].material.color.getHex();
  [-.065, .065].forEach(x => { ball(g, .03, 0x231726, x, 1.08, .175); ball(g, .04, 0xff8fa8, x * 1.9, 1.02, .15, [1, .6, .4]); });
  put(g, new THREE.TorusGeometry(.04, .009, 6, 10, Math.PI), 0x7a2f3f, 0, 1.01, .187).rotation.z = Math.PI;
  put(g, new THREE.TorusGeometry(.17, .055, 8, 18), DECO[i % 4], 0, .87, 0).rotation.x = Math.PI / 2;
  put(g, BOX, DECO[i % 4], .08, .73, .22, [.09, .24, .04]);
  n.legs.forEach(l => ball(l, .085, 0x3a2b52, 0, -.34, .04, [1, .7, 1.35]));
  if (i % 2) { g.children[2].visible = g.children[3].visible = false;
    put(g, CONE, 0xe63950, 0, 1.36, -.02, [.18, .34, .18]); put(g, new THREE.TorusGeometry(.17, .045, 8, 18), 0xffffff, 0, 1.2, 0).rotation.x = Math.PI / 2; ball(g, .065, 0xffffff, 0, 1.55, -.02); }
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .24, .84, 0); a.rotation.z = s * .25; g.add(a); rod(a, .045, .32, coat, 0, -.16, 0); ball(a, .06, g.children[1].material.color.getHex(), 0, -.34, 0); return a; });
  if (i % 4 === 0) { rod(arms[1], .006, .9, 0xffffff, 0, .11, 0); ball(arms[1], .2, DECO[i % 3], 0, .75, 0, [1, 1.2, 1]); }
  return { n, arms };
});

/* ---------- snow ---------- */
const SN = 500, sp = new Float32Array(SN * 3);
for (let i = 0; i < SN; i++) sp.set([rr(-22, 22), rr(0, 14), rr(-14, 20)], i * 3);
const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .13, transparent: true, opacity: .9, depthWrite: false })));

/* ---------- museum: fewer pillars ---------- */
const pillar = IN.children.filter(o => o.geometry && o.geometry.type === 'CylinderGeometry' && Math.abs(Math.abs(o.position.x) - 8.6) < .01);
pillar.forEach(o => { const z = o.position.z; if (z === -5 || z === -26) { o.position.x = Math.sign(o.position.x) * 11.2; o.position.z = z === -5 ? 1.8 : -29.2; } else IN.remove(o); });
for (let i = ID.hit.length - 1; i >= 0; i--) if (Math.abs(Math.abs(ID.hit[i][0]) - 8.6) < .01) ID.hit.splice(i, 1);

/* ---------- frames: sweet call signs ---------- */
const big = artMeshes.find(a => a.userData.i === 10), other = artMeshes.find(a => a.userData.i === 3);
if (big && other) { const m = big.material; big.material = other.material; other.material = m; } // balcony photo goes to the centre
[['My Princess', 'Elegant in purple, and she does not even have to try.'],
 ['My Hardworking Lovey', 'Your wins are my favorite thing to celebrate.'],
 ['My Sunshine', 'You light up my life, and I love you for it.'],
 ['Pretty Baby', 'You are my favorite person to be around.'],
 ['My Love', 'Proud of you today, tomorrow and always.'],
 ['Honey Bunch', 'Head on your shoulder, heart right at home.'],
 ['Cutie Pie', 'Silly faces, serious love.'],
 ['My One and Only', 'The best part of every day is you.'],
 ['Baby & Boo', 'Stuck together, and happily so.'],
 ['Snuggle Bug', 'My favorite place is right next to you.'],
 ['My Bebi', 'Sunset behind you, and you still steal the view.'],
 ['Sweetheart', 'One look, and I am yours all over again.'],
 ['Love of My Life', 'You and me, every single day.'],
].forEach((a, i) => ARTWORKS[i] = a);

/* ---------- animation ---------- */
const render = renderer.render;
renderer.render = (sc, camera) => {
  const t = clock.elapsedTime;
  if (cur === OUT) {
    props.forEach(g => g.visible = !(focus && Math.abs(g.position.x - focus.c.x) < 4.5 && g.position.z > focus.c.z + .5));
    lights.forEach((l, i) => l.visible = Math.sin(t * 3 + i * 1.7) > -.6);
    sway.forEach((s, i) => s.rotation.z = Math.sin(t * 1.2 + i) * .035);
    flowers.forEach((f, i) => f.rotation.z = Math.sin(t * 2 + i) * .07);
    bees.forEach(([b, f], i) => b.position.set(f.position.x + Math.cos(t * 2 + i) * .7, 1.7 + Math.sin(t * 5 + i) * .15, f.position.z + Math.sin(t * 2 + i) * .7));
    folk.forEach(({ n, arms }) => arms.forEach((a, k) => a.rotation.x = n.legs[1 - k].rotation.x * .8));
    for (let i = 0; i < SN; i++) { sp[i * 3 + 1] -= .012; sp[i * 3] += Math.sin(t + i) * .004; if (sp[i * 3 + 1] < 0) sp[i * 3 + 1] = 14; }
    sg.attributes.position.needsUpdate = true;
  }
  render.call(renderer, sc, camera);
};
})();
