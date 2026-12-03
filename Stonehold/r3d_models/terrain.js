import { THREE, M, T, rand } from './lib.js';
import { oak, pine, bush, rock, noise3 } from './nature.js';
export const G = 24;
const RIV = [[G + 2.6, -14], [G + 3.4, -6], [G + 2.7, 1], [G + 3.6, 7], [G + 3.1, 13], [G + 4.3, 19], [G + 3.6, 26], [G + 4.4, 34]];
const rivD = (x, y) => { let m = 1e9; for (let i = 0; i < RIV.length - 1; i++) { const [a, b] = RIV[i], [c, d] = RIV[i + 1], dx = c - a, dy = d - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x - a - dx * t, y - b - dy * t)); } return m; };
const PONDS = [[-5, 6, 2.6, 1.9], [6, -5, 1.8, 1.4]];
const pondD = (x, y) => Math.min(...PONDS.map(([cx, cy, rx, ry]) => Math.hypot((x - cx) / rx, (y - cy) / ry)));
const PY = G / 2 + 1; // path and bridge line
const tex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
const blade = (x, w, h, n, cols) => { for (let i = 0; i < n; i++) { const a = rand() * w, b = rand() * h; x.strokeStyle = cols[i % cols.length]; x.lineWidth = 1 + rand(); x.beginPath(); x.moveTo(a - 2, b - 5 - rand() * 4); x.lineTo(a, b); x.lineTo(a + 2, b - 6 - rand() * 4); x.stroke(); } };
/* meadow around the plateau, with river, ponds and path painted in */
function meadowTex(L, R) {
  const S = 4096, k = S / (R - L);
  return tex(S, S, (x, w, h) => {
    const P = (gx, gy) => [(gx - L) * k, (gy - L) * k];
    x.fillStyle = '#4f9a2c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const [a, b] = P(L + rand() * (R - L), L + rand() * (R - L)), r = k * (1 + rand() * 4), g = x.createRadialGradient(a, b, 0, a, b, r); const c = rand() < .5 ? 'rgba(130,200,70,' : 'rgba(30,90,20,'; g.addColorStop(0, c + '.35)'); g.addColorStop(1, c + '0)'); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); }
    blade(x, w, h, 60000, ['rgba(160,225,90,.5)', 'rgba(35,95,20,.45)', 'rgba(110,180,60,.4)']);
    // path to the bridge
    x.lineCap = 'round'; x.strokeStyle = '#a07a48'; x.lineWidth = k * 1.25; x.beginPath(); x.moveTo(...P(G + 16, PY)); x.lineTo(...P(G - 1, PY)); x.stroke(); x.strokeStyle = '#d6bb84'; x.lineWidth = k * .95; x.stroke();
    for (let i = 0; i < 300; i++) { const [a, b] = P(G + rand() * 16, PY + (rand() - .5) * .8); x.fillStyle = rand() < .5 ? 'rgba(120,90,50,.45)' : 'rgba(240,220,170,.5)'; x.beginPath(); x.ellipse(a, b, 2 + rand() * 4, 1.5 + rand() * 2.5, rand() * 3, 0, 7); x.fill(); }
    // river banks (water itself is a mesh)
    const pts = RIV.map(([a, b]) => P(a, b)); const st = (wd, c) => { x.strokeStyle = c; x.lineWidth = wd; x.lineJoin = 'round'; x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; x.quadraticCurveTo(...pts[i], ...m); } x.lineTo(...pts[pts.length - 1]); x.stroke(); };
    st(k * 3.3, '#6e9a3a'); st(k * 2.9, '#cdb682'); st(k * 2.5, '#9a8a62');
    for (const [cx, cy, rx, ry] of PONDS) { const [a, b] = P(cx, cy); x.fillStyle = '#d8c48e'; x.beginPath(); x.ellipse(a, b, rx * k + k * .35, ry * k + k * .35, 0, 0, 7); x.fill(); x.fillStyle = '#8a7a52'; x.beginPath(); x.ellipse(a, b, rx * k, ry * k, 0, 0, 7); x.fill(); }
  });
}
function waterMat(c1, c2) { return new THREE.MeshStandardMaterial({ map: tex(512, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(255,255,255,${.08 + rand() * .2})`; x.lineWidth = 1 + rand() * 2; const a = rand() * w, b = rand() * h; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 10, b - 4, a + 22 + rand() * 20, b); x.stroke(); } }, [4, 4]), roughness: .15, metalness: .1 }); }
function riverMesh() {
  const curve = new THREE.CatmullRomCurve3(RIV.map(([a, b]) => new THREE.Vector3(a, 0, b))), N = 220, w = 1.05, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPoint(t), d = curve.getTangent(t), n = new THREE.Vector3(-d.z, 0, d.x).normalize(); for (const s of [-1, 1]) { pos.push(p.x + n.x * w * s, -.66, p.z + n.z * w * s); uv.push(s > 0 ? 1 : 0, t * 12); } if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const wm = waterMat('#2a78b4', '#4fb0de'); wm.side = THREE.DoubleSide; const m = new THREE.Mesh(g, wm); m.receiveShadow = true; return m;
}
function bridge(g) {
  const wood = M.wood('#9a6a35', 8), dark = M.beam('#5a3519'), y0 = PY - .55, y1 = PY + .55, x0 = G + 1.9, x1 = G + 5.6, top = -.42;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, .08, y1 - y0), wood); deck.position.set((x0 + x1) / 2, top, PY); deck.castShadow = deck.receiveShadow = true; g.add(deck);
  for (let a = x0 + .1; a < x1; a += .22) { const p = new THREE.Mesh(new THREE.BoxGeometry(.18, .03, y1 - y0 + .06), M.std({ color: rand() < .5 ? '#a8763f' : '#91602e' })); p.position.set(a, top + .055, PY); p.castShadow = p.receiveShadow = true; g.add(p); }
  for (const yy of [y0 + .04, y1 - .04]) { for (let a = x0 + .1; a <= x1; a += .9) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .5, 8), dark); p.position.set(a, top + .2, yy); p.castShadow = true; g.add(p); } const r = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, .06, .06), dark); r.position.set((x0 + x1) / 2, top + .43, yy); r.castShadow = true; g.add(r); }
  for (const a of [x0 + .5, x1 - .5]) for (const yy of [y0 + .1, y1 - .1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .5, 8), dark); p.position.set(a, top - .25, yy); g.add(p); }
}
/* stone stairs down the cliff to the path */
function stairs(g) { const st = M.stone('#b8b0a0'); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.32, .16, 1.1), st); b.position.set(G + .25 + k * .3, -.08 - k * .16, PY); b.castShadow = b.receiveShadow = true; g.add(b); } }
/* the raised plateau the village stands on */
export function plateauTop() {
  const S = 4096, k = S / G;
  return tex(S, S, (x, w, h) => {
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const n = (Math.sin(i * 1.3 + j * .7) + Math.sin(i * .4 - j * 1.1)) * 3 + (rand() - .5) * 4; const base = (i + j) % 2 ? [122, 190, 66] : [108, 176, 56]; x.fillStyle = `rgb(${base[0] + n},${base[1] + n},${base[2] + n * .6})`; x.fillRect(i * k, j * k, k + 1, k + 1); }
    for (let i = 0; i < 700; i++) { const a = rand() * w, b = rand() * h, r = k * (.6 + rand() * 2.4), g = x.createRadialGradient(a, b, 0, a, b, r); const c = rand() < .5 ? 'rgba(200,245,140,' : 'rgba(60,120,30,'; g.addColorStop(0, c + '.07)'); g.addColorStop(1, c + '0)'); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); }
    blade(x, w, h, 140000, ['rgba(175,232,105,.55)', 'rgba(45,105,22,.45)', 'rgba(140,205,80,.4)']);
    for (let i = 0; i < 260; i++) { const a = rand() * w, b = rand() * h; x.fillStyle = ['#fff6d8', '#ffb3c7', '#ffd34d'][i % 3]; for (let q = 0; q < 3; q++) { x.beginPath(); x.arc(a + (rand() - .5) * 14, b + (rand() - .5) * 10, 3 + rand() * 2, 0, 7); x.fill(); } }
    x.strokeStyle = 'rgba(40,90,20,.16)'; x.lineWidth = 2.5; for (let i = 0; i <= G; i++) { x.beginPath(); x.moveTo(i * k, 0); x.lineTo(i * k, h); x.stroke(); x.beginPath(); x.moveTo(0, i * k); x.lineTo(w, i * k); x.stroke(); }
  });
}
function cliffWall(len, h) {
  // a wall of lumpy rock along x from 0..len, facing +z
  const seg = Math.round(len * 6), geo = new THREE.PlaneGeometry(len, h, seg, 6), p = geo.attributes.position, col = [];
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), n = noise3(x * 1.7, y * 2.5, 3) - .5, n2 = noise3(x * 5, y * 6, 7) - .5; p.setZ(i, n * .22 + n2 * .06 + (y > h / 2 - .02 ? .08 : 0)); const c = new THREE.Color('#857a68').lerp(new THREE.Color('#a99d88'), .5 + n * 1.2 + n2 * .6); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true })); m.castShadow = m.receiveShadow = true; return m;
}
export function buildPlateau(g) {
  const H = .66, E = .55;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(G + 2 * E, G + 2 * E), M.std({ map: plateauTop(), roughness: 1 })); top.material.map.repeat.set(1, 1);
  // map the texture so the 24x24 tiles land exactly on the grid
  const uv = top.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) { uv.setXY(i, (uv.getX(i) * (G + 2 * E) - E) / G, (uv.getY(i) * (G + 2 * E) - E) / G); }
  top.material.map.wrapS = top.material.map.wrapT = THREE.MirroredRepeatWrapping;
  top.rotation.x = -Math.PI / 2; top.position.set(G / 2, 0, G / 2); top.receiveShadow = true; g.add(top);
  // grassy lip
  const lipM = M.std({ color: '#5fae36', roughness: 1 });
  for (const [x, z, w, d] of [[G / 2, G + E, G + 2 * E + .1, .16], [G + E, G / 2, .16, G + 2 * E + .1], [G / 2, -E, G + 2 * E + .1, .16], [-E, G / 2, .16, G + 2 * E + .1]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, .1, d), lipM); b.position.set(x, -.02, z); b.receiveShadow = true; g.add(b); }
  for (let i = 0; i < 160; i++) { const side = i % 4, t = -E + rand() * (G + 2 * E), [x, z] = side == 0 ? [t, G + E] : side == 1 ? [G + E, t] : side == 2 ? [t, -E] : [-E, t]; const l = new THREE.Mesh(new THREE.SphereGeometry(.09 + rand() * .07, 8, 6), lipM); l.scale.set(1.4, .7, 1.4); l.position.set(x, -.07 - rand() * .06, z); l.castShadow = true; g.add(l); }
  // rock cliffs on the two sides facing the camera (and the back ones for shadows)
  const f1 = cliffWall(G + 2 * E, H); f1.position.set(G / 2, -H / 2, G + E); g.add(f1);
  const f2 = cliffWall(G + 2 * E, H); f2.rotation.y = Math.PI / 2; f2.position.set(G + E, -H / 2, G / 2); g.add(f2);
  for (let i = 0; i < 40; i++) { const r = rock(.12 + rand() * .2, .7, rand() < .4); const side = i % 2, t = -E + rand() * (G + 2 * E); r.position.x = side ? G + E + .15 : t; r.position.z = side ? t : G + E + .15; r.position.y -= H; g.add(r); }
  // thousands of little 3D grass tufts and pebbles so the ground has depth
  const tg = new THREE.ConeGeometry(.018, .13, 4); tg.translate(0, .065, 0);
  for (const [n, c] of [[9000, '#5fae36'], [7000, '#86cc4a'], [3000, '#3f8a26']]) { const im = new THREE.InstancedMesh(tg, M.std({ color: c, roughness: 1 }), n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const x = rand() * G, z = rand() * G; o.position.set(x, 0, z); o.rotation.set((rand() - .5) * .7, rand() * 6, (rand() - .5) * .7); const s2 = .6 + rand() * .9; o.scale.set(s2, s2 * (.7 + rand() * .6), s2); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    im.castShadow = true; im.receiveShadow = true; g.add(im); }
  const pg = new THREE.DodecahedronGeometry(.035, 0), pm = new THREE.InstancedMesh(pg, M.std({ color: '#b5ae9e', roughness: .9, flatShading: true }), 900), o2 = new THREE.Object3D();
  for (let i = 0; i < 900; i++) { o2.position.set(rand() * G, .01, rand() * G); o2.rotation.set(rand() * 3, rand() * 3, 0); o2.scale.set(1 + rand(), .5 + rand() * .4, 1 + rand()); o2.updateMatrix(); pm.setMatrixAt(i, o2.matrix); } pm.castShadow = true; g.add(pm);
  stairs(g);
}
export function buildLand(g) {
  const L = -16, R = G + 16;
  const mead = new THREE.Mesh(new THREE.PlaneGeometry(R - L, R - L), M.std({ map: meadowTex(L, R), roughness: 1 })); mead.rotation.x = -Math.PI / 2; mead.position.set((L + R) / 2, -.68, (L + R) / 2); mead.receiveShadow = true; g.add(mead);
  g.add(riverMesh()); bridge(g);
  for (const [cx, cy, rx, ry] of PONDS) { const wmat = waterMat('#3f8fd0', '#6fc3ea'); wmat.map.repeat.set(1, 1); const w = new THREE.Mesh(new THREE.CircleGeometry(1, 40), wmat); w.rotation.x = -Math.PI / 2; w.scale.set(rx - .15, ry - .15, 1); w.position.set(cx, -.655, cy); g.add(w);
    for (const [a, b] of [[.5, -.3], [-.6, .4], [.2, .7]]) { const lp = new THREE.Mesh(new THREE.CircleGeometry(.22, 14, .4, 5.9), M.std({ color: '#5aa832' })); lp.rotation.x = -Math.PI / 2; lp.position.set(cx + a, -.645, cy + b); g.add(lp); } }
  // forest and rocks, kept off the plateau, the water and the path
  const free = (x, y, pad) => !(x > -1.4 - pad && y > -1.4 - pad && x < G + 1.4 + pad && y < G + 1.4 + pad) && rivD(x, y) > 1.9 + pad && pondD(x, y) > 1.25 && !(Math.abs(y - PY) < 1.2 && x > G);
  for (let i = 0; i < 1500; i++) { const x = L + rand() * (R - L), y = L + rand() * (R - L); if (!free(x, y, 0)) continue; const r = rand(), s = .8 + rand() * .55; let o;
    if (r < .42) o = oak(s); else if (r < .72) o = pine(s * 1.1); else if (r < .9) o = bush(s, rand() < .3); else o = rock(.2 + rand() * .35, .7);
    if (r >= .9) o.position.y -= .68; o.position.x = x; o.position.z = y; o.position.y += -.68; o.rotation.y = rand() * 6; g.add(o); }
  for (const [x, y, n] of [[-3, -2.5, 4], [G + 1.8, -3, 3], [-3.2, G + 2, 4], [6, G + 2.8, 3], [G + 6, 4, 3]]) for (let i = 0; i < n; i++) { const r = rock(.3 + rand() * .3, .7); r.position.x = x + (rand() - .5) * 1.8; r.position.z = y + (rand() - .5) * 1.8; r.position.y -= .68; g.add(r); }
}
